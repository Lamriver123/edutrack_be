import {
  downloadStoredReceiptPdf,
  ReceiptPdfDownloadCache,
} from './receipt-pdf-download';

const pdf = Buffer.from('%PDF-1.7\nexample');
const url = 'https://res.cloudinary.com/demo/raw/upload/v1/receipts/issued.pdf';

describe('stored receipt PDF download', () => {
  afterEach(() => jest.restoreAllMocks());

  it('downloads an existing PDF with a deadline and without following redirects', async () => {
    const fetch = jest
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(pdf.toString()));
    await expect(downloadStoredReceiptPdf(url)).resolves.toEqual(pdf);
    expect(fetch).toHaveBeenCalledWith(
      new URL(url),
      expect.objectContaining({ redirect: 'error' }),
    );
    expect(fetch.mock.calls[0][1]?.signal).toBeInstanceOf(AbortSignal);
  });

  it.each([
    'http://res.cloudinary.com/demo/raw/upload/a.pdf',
    'https://127.0.0.1/private.pdf',
    'https://res.cloudinary.com.evil.test/demo/raw/upload/a.pdf',
    'https://user:password@res.cloudinary.com/demo/raw/upload/a.pdf',
    'https://res.cloudinary.com/demo/image/fetch/https://example.test/a.pdf',
  ])('does not fetch an unsafe stored URL: %s', async (value) => {
    const fetch = jest.spyOn(globalThis, 'fetch');
    await expect(downloadStoredReceiptPdf(value)).rejects.toThrow(
      'không hợp lệ',
    );
    expect(fetch).not.toHaveBeenCalled();
  });

  it('rejects a successful non-PDF response instead of opening an empty viewer', async () => {
    jest
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('<html>Error</html>'));
    await expect(downloadStoredReceiptPdf(url)).rejects.toThrow('không hợp lệ');
  });

  it('rejects an oversized file before buffering it', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('%PDF-', {
        headers: { 'content-length': String(20 * 1024 * 1024 + 1) },
      }),
    );
    await expect(downloadStoredReceiptPdf(url)).rejects.toThrow('dung lượng');
  });

  it('also bounds streamed content when content-length is absent', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new Uint8Array(11 * 1024 * 1024));
            controller.enqueue(new Uint8Array(11 * 1024 * 1024));
            controller.close();
          },
        }),
      ),
    );
    await expect(downloadStoredReceiptPdf(url)).rejects.toThrow('dung lượng');
  });
});

describe('receipt PDF download cache', () => {
  afterEach(() => jest.restoreAllMocks());

  it('coalesces concurrent loads and reuses successful bytes', async () => {
    const cache = new ReceiptPdfDownloadCache();
    let resolve!: (buffer: Buffer) => void;
    const load = jest.fn(
      () =>
        new Promise<Buffer>((done) => {
          resolve = done;
        }),
    );
    const first = cache.get('teacher:receipt:version', load);
    const second = cache.get('teacher:receipt:version', load);
    expect(load).toHaveBeenCalledTimes(1);
    resolve(pdf);
    await expect(Promise.all([first, second])).resolves.toEqual([pdf, pdf]);
    await expect(cache.get('teacher:receipt:version', load)).resolves.toEqual(
      pdf,
    );
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('does not cache failed loads and allows retry', async () => {
    const cache = new ReceiptPdfDownloadCache();
    const load = jest
      .fn()
      .mockRejectedValueOnce(new Error('Unavailable'))
      .mockResolvedValue(pdf);
    await expect(cache.get('receipt', load)).rejects.toThrow('Unavailable');
    await expect(cache.get('receipt', load)).resolves.toEqual(pdf);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('expires entries after five minutes', async () => {
    const now = jest.spyOn(Date, 'now').mockReturnValue(1000);
    const cache = new ReceiptPdfDownloadCache();
    const load = jest.fn().mockResolvedValue(pdf);
    await cache.get('receipt', load);
    now.mockReturnValue(302000);
    await cache.get('receipt', load);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('evicts old entries instead of retaining every invoice indefinitely', async () => {
    const cache = new ReceiptPdfDownloadCache();
    const load = jest.fn().mockResolvedValue(pdf);
    for (let index = 0; index < 17; index++)
      await cache.get(String(index), load);
    await cache.get('0', load);
    expect(load).toHaveBeenCalledTimes(18);
  });
});
