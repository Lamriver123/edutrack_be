const MAX_PDF_BYTES = 20 * 1024 * 1024;
const MAX_CACHE_BYTES = 32 * 1024 * 1024;
const MAX_CACHE_ENTRIES = 16;
const CACHE_TTL_MS = 5 * 60 * 1000;

export function isReceiptPdf(buffer: Buffer) {
  return buffer.subarray(0, 5).equals(Buffer.from('%PDF-'));
}

export async function downloadStoredReceiptPdf(value: string) {
  const url = new URL(value);
  if (
    url.protocol !== 'https:' ||
    url.hostname !== 'res.cloudinary.com' ||
    url.port ||
    url.username ||
    url.password ||
    !/^\/[^/]+\/(raw|image)\/upload\//.test(url.pathname)
  ) {
    throw new Error('Địa chỉ PDF đã lưu không hợp lệ.');
  }

  const response = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    redirect: 'error',
  });
  if (!response.ok || !response.body) {
    throw new Error('Không thể tải PDF đã lưu.');
  }
  if (Number(response.headers.get('content-length')) > MAX_PDF_BYTES) {
    void response.body.cancel().catch(() => undefined);
    throw new Error('PDF vượt quá dung lượng cho phép.');
  }
  const reader = response.body.getReader();
  const chunks: Buffer[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      size += chunk.byteLength;
      if (size > MAX_PDF_BYTES)
        throw new Error('PDF vượt quá dung lượng cho phép.');
      chunks.push(Buffer.from(chunk));
    }
  } catch (error) {
    await reader.cancel().catch(() => undefined);
    throw error;
  } finally {
    reader.releaseLock();
  }
  const buffer = Buffer.concat(chunks);
  if (!isReceiptPdf(buffer)) throw new Error('PDF đã lưu không hợp lệ.');
  return buffer;
}

export class ReceiptPdfDownloadCache {
  private readonly entries = new Map<
    string,
    { buffer: Buffer; expiresAt: number }
  >();
  private readonly pending = new Map<string, Promise<Buffer>>();
  private bytes = 0;

  get(key: string, load: () => Promise<Buffer>) {
    const cached = this.entries.get(key);
    if (cached && cached.expiresAt > Date.now()) {
      this.entries.delete(key);
      this.entries.set(key, cached);
      return Promise.resolve(cached.buffer);
    }
    const pending = this.pending.get(key);
    if (pending) return pending;
    const request = load()
      .then((buffer) => {
        if (!isReceiptPdf(buffer))
          throw new Error('Không tạo được file PDF hợp lệ.');
        if (buffer.length <= MAX_CACHE_BYTES) {
          this.remove(key);
          this.entries.set(key, {
            buffer,
            expiresAt: Date.now() + CACHE_TTL_MS,
          });
          this.bytes += buffer.length;
          while (
            this.bytes > MAX_CACHE_BYTES ||
            this.entries.size > MAX_CACHE_ENTRIES
          ) {
            const oldest = this.entries.keys().next();
            if (oldest.done) break;
            this.remove(oldest.value);
          }
        }
        return buffer;
      })
      .finally(() => this.pending.delete(key));
    this.pending.set(key, request);
    return request;
  }

  private remove(key: string) {
    const entry = this.entries.get(key);
    if (entry) this.bytes -= entry.buffer.length;
    this.entries.delete(key);
  }
}
