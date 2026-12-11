import { NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { ReceiptsService } from './receipts.service';
import { ReceiptPdfStatus } from '../school-management/enums';
import { ReceiptDocument } from '../school-management/schemas';

const teacherId = new Types.ObjectId();
const receiptId = new Types.ObjectId();
const pdf = Buffer.from('%PDF-1.7\nstored artifact');

function fixture() {
  const receipt = {
    _id: receiptId,
    teacherId,
    receiptNumber: 'INV-001',
    issuedAt: new Date('2026-12-01T00:00:00Z'),
    pdfGeneratedAt: new Date('2026-12-01T00:01:00Z'),
    pdfStatus: ReceiptPdfStatus.Generated,
    pdfUrl: 'https://res.cloudinary.com/demo/raw/upload/v1/receipts/inv.pdf',
    studentSnapshot: { fullName: 'Học sinh' },
    renderSnapshot: { html: '<html>Frozen invoice</html>' },
  };
  const model = {
    findOne: jest.fn((filter: { teacherId: Types.ObjectId }) => ({
      exec: jest
        .fn()
        .mockResolvedValue(filter.teacherId.equals(teacherId) ? receipt : null),
    })),
    find: jest.fn(() => ({ exec: jest.fn().mockResolvedValue([receipt]) })),
    updateOne: jest.fn(),
  };
  const args = Array.from({ length: 16 }, () => ({}));
  args[11] = model;
  const service = new ReceiptsService(
    ...(args as unknown as ConstructorParameters<typeof ReceiptsService>),
  );
  const internals = service as unknown as {
    renderReceiptPdfBuffer: (receipt: ReceiptDocument) => Promise<Buffer>;
  };
  const render = jest
    .spyOn(internals, 'renderReceiptPdfBuffer')
    .mockResolvedValue(Buffer.from('%PDF-frozen fallback'));
  return { service, receipt, model, render };
}

describe('issued receipt downloads', () => {
  afterEach(() => jest.restoreAllMocks());

  it('uses the saved PDF and does not launch another render, including repeated views', async () => {
    const { service, model, render } = fixture();
    const fetch = jest
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(pdf.toString()));
    const first = await service.getReceiptDownload(
      String(teacherId),
      String(receiptId),
    );
    const second = await service.getReceiptDownload(
      String(teacherId),
      String(receiptId),
    );
    expect(first.buffer).toEqual(pdf);
    expect(second.buffer).toEqual(pdf);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(render).not.toHaveBeenCalled();
    expect(model.findOne).toHaveBeenCalledTimes(2);
    expect(model.updateOne).not.toHaveBeenCalled();
  });

  it('checks ownership again even when the file bytes are cached', async () => {
    const { service, render } = fixture();
    const fetch = jest
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(pdf.toString()));
    await service.getReceiptDownload(String(teacherId), String(receiptId));
    await expect(
      service.getReceiptDownload(
        String(new Types.ObjectId()),
        String(receiptId),
      ),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(render).not.toHaveBeenCalled();
  });

  it('uses a new cache key after retry generates a newer PDF', async () => {
    const { service, receipt } = fixture();
    const fetch = jest
      .spyOn(globalThis, 'fetch')
      .mockImplementation(() => Promise.resolve(new Response(pdf.toString())));
    await service.getReceiptDownload(String(teacherId), String(receiptId));
    receipt.pdfGeneratedAt = new Date('2026-12-02T00:00:00Z');
    await service.getReceiptDownload(String(teacherId), String(receiptId));
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('falls back to the existing snapshot when the stored file is unavailable', async () => {
    const { service, receipt, model, render } = fixture();
    const original = JSON.stringify(receipt);
    jest
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('Missing', { status: 404 }));
    const result = await service.getReceiptDownload(
      String(teacherId),
      String(receiptId),
    );
    expect(result.buffer).toEqual(Buffer.from('%PDF-frozen fallback'));
    expect(render).toHaveBeenCalledWith(receipt);
    expect(JSON.stringify(receipt)).toBe(original);
    expect(model.updateOne).not.toHaveBeenCalled();
  });

  it('keeps legacy receipts without a stored URL downloadable', async () => {
    const { service, receipt, render } = fixture();
    receipt.pdfUrl = '';
    const fetch = jest.spyOn(globalThis, 'fetch');
    await service.getReceiptDownload(String(teacherId), String(receiptId));
    expect(fetch).not.toHaveBeenCalled();
    expect(render).toHaveBeenCalledWith(receipt);
  });

  it('also uses stored PDFs in bulk downloads after validating all ownership', async () => {
    const { service, render, model } = fixture();
    jest
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(pdf.toString()));
    const result = await service.getReceiptsBulkDownload(String(teacherId), [
      String(receiptId),
    ]);
    expect(result.buffer.subarray(0, 2).toString()).toBe('PK');
    expect(render).not.toHaveBeenCalled();
    expect(model.find).toHaveBeenCalledWith(
      expect.objectContaining({ teacherId }),
    );
  });
});
