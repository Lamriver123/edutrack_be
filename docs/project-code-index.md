# EduTrack — chỉ mục mã nguồn BE + FE

Sinh từ mã nguồn bằng node scripts/project-index.cjs trong backend. Đọc [project-guide.md](project-guide.md) trước, rồi tìm đúng đường dẫn hoặc symbol trong file này. Chỉ mục ghi cấu trúc tĩnh; kiểu trả về suy luận và nghiệp vụ cần đọc hướng dẫn hoặc method đích.

Mốc sinh chỉ mục: 2026-12-21 (Việt Nam). Backend: 13f96a66d3529483eb985c79a2fe07c5bf6cd200. Frontend: 5b8ffe40a2fe4de7eacc5b7960751d400daf3fda.

Phạm vi: 406 file mã/cấu hình/style/tài nguyên văn bản, 79706 dòng. Loại trừ dependency, build/cache, log, credential JSON, .env runtime và dữ liệu backup; .env.example chỉ chứa mẫu cấu hình. Không đọc/ghi DB hoặc gọi dịch vụ ngoài.

## Cách tra cứu

- Dùng tìm kiếm theo route, DTO, schema, tên component, tên method hoặc tên test.
- Dòng ghi trong chỉ mục là vị trí tại mốc sinh; có thể đổi sau chỉnh sửa. Tìm symbol nếu dòng lệch.
- Kiểm tra tài liệu lỗi thời: node scripts/project-index.cjs --check. Mã thoát 1 nghĩa là có file đã thay đổi; đọc diff của những file đó, cập nhật hướng dẫn rồi sinh lại chỉ mục.
- Chỉ mục và snapshot hash tự sinh; không dùng để kết luận test đã chạy hoặc tính năng đã deploy.

## Danh mục file

| File | Dòng | Thành phần chính |
| --- | ---: | --- |
| [edutrack_be/.env.example](../.env.example) | 48 |  |
| [edutrack_be/.gitignore](../.gitignore) | 52 |  |
| [edutrack_be/eslint.config.mjs](../eslint.config.mjs) | 36 |  |
| [edutrack_be/nest-cli.json](../nest-cli.json) | 9 |  |
| [edutrack_be/package.json](../package.json) | 118 |  |
| [edutrack_be/render.yaml](../render.yaml) | 81 |  |
| [edutrack_be/scripts/project-index.cjs](../scripts/project-index.cjs) | 141 | decoratorArgument, visitFiles, decorators, readRecord |
| [edutrack_be/src/app.controller.spec.ts](../src/app.controller.spec.ts) | 27 |  |
| [edutrack_be/src/app.controller.ts](../src/app.controller.ts) | 13 | AppController |
| [edutrack_be/src/app.module.ts](../src/app.module.ts) | 51 | AppModule |
| [edutrack_be/src/app.service.ts](../src/app.service.ts) | 13 | AppService |
| [edutrack_be/src/common/decorators/current-user.decorator.ts](../src/common/decorators/current-user.decorator.ts) | 11 | CurrentUser |
| [edutrack_be/src/common/types/authenticated-request.type.ts](../src/common/types/authenticated-request.type.ts) | 13 | JwtUser, AuthenticatedRequest |
| [edutrack_be/src/common/utils/search-normalizer.ts](../src/common/utils/search-normalizer.ts) | 14 | normalizeSearchText, escapeRegex |
| [edutrack_be/src/common/utils/vietnam-time.ts](../src/common/utils/vietnam-time.ts) | 70 | convertVietnamWeeklyTimeToUtc, convertUtcWeeklyTimeToVietnam, convertVietnamTimeToUtc, convertUtcTimeToVietnam, shiftWeeklyTime, shiftTime, parseTimeToMinutes, formatMinutesToTime, WeeklyTimePoint |
| [edutrack_be/src/config/configuration.spec.ts](../src/config/configuration.spec.ts) | 84 |  |
| [edutrack_be/src/config/configuration.ts](../src/config/configuration.ts) | 160 |  |
| [edutrack_be/src/database/database.module.ts](../src/database/database.module.ts) | 22 | DatabaseModule |
| [edutrack_be/src/main.ts](../src/main.ts) | 40 | bootstrap |
| [edutrack_be/src/modules/ai/ai-schedule.service.ts](../src/modules/ai/ai-schedule.service.ts) | 472 | AiScheduleService |
| [edutrack_be/src/modules/ai/ai.controller.ts](../src/modules/ai/ai.controller.ts) | 36 | AiController |
| [edutrack_be/src/modules/ai/ai.module.ts](../src/modules/ai/ai.module.ts) | 19 | AiModule |
| [edutrack_be/src/modules/ai/dto/ai-chat.dto.ts](../src/modules/ai/dto/ai-chat.dto.ts) | 13 | AiChatDto |
| [edutrack_be/src/modules/ai/schemas/ai-session.schema.ts](../src/modules/ai/schemas/ai-session.schema.ts) | 51 | AiChatMessage, AiSession, AiChatMessageSchema, AiSessionDocument, AiSessionSchema |
| [edutrack_be/src/modules/auth/auth.controller.spec.ts](../src/modules/auth/auth.controller.spec.ts) | 186 | createSession, createController, createResponse |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts) | 178 | AuthController |
| [edutrack_be/src/modules/auth/auth.module.ts](../src/modules/auth/auth.module.ts) | 33 | AuthModule |
| [edutrack_be/src/modules/auth/auth.service.ts](../src/modules/auth/auth.service.ts) | 771 | AuthService |
| [edutrack_be/src/modules/auth/dto/forgot-password.dto.ts](../src/modules/auth/dto/forgot-password.dto.ts) | 12 | ForgotPasswordDto |
| [edutrack_be/src/modules/auth/dto/login.dto.ts](../src/modules/auth/dto/login.dto.ts) | 11 | LoginDto |
| [edutrack_be/src/modules/auth/dto/register.dto.ts](../src/modules/auth/dto/register.dto.ts) | 17 | RegisterDto |
| [edutrack_be/src/modules/auth/dto/resend-otp.dto.ts](../src/modules/auth/dto/resend-otp.dto.ts) | 7 | ResendOtpDto |
| [edutrack_be/src/modules/auth/dto/resend-password-reset-otp.dto.ts](../src/modules/auth/dto/resend-password-reset-otp.dto.ts) | 7 | ResendPasswordResetOtpDto |
| [edutrack_be/src/modules/auth/dto/reset-password.dto.ts](../src/modules/auth/dto/reset-password.dto.ts) | 12 | ResetPasswordDto |
| [edutrack_be/src/modules/auth/dto/verify-otp.dto.ts](../src/modules/auth/dto/verify-otp.dto.ts) | 12 | VerifyOtpDto |
| [edutrack_be/src/modules/auth/guards/jwt-auth.guard.ts](../src/modules/auth/guards/jwt-auth.guard.ts) | 6 | JwtAuthGuard |
| [edutrack_be/src/modules/auth/strategies/jwt.strategy.ts](../src/modules/auth/strategies/jwt.strategy.ts) | 31 | JwtStrategy |
| [edutrack_be/src/modules/auth/types/auth-response.type.ts](../src/modules/auth/types/auth-response.type.ts) | 12 | AuthResponse, AuthSession |
| [edutrack_be/src/modules/auth/types/jwt-payload.type.ts](../src/modules/auth/types/jwt-payload.type.ts) | 11 | JwtTokenType, JwtPayload |
| [edutrack_be/src/modules/backup/backup-check.cli.ts](../src/modules/backup/backup-check.cli.ts) | 60 | BackupCheckModule, main |
| [edutrack_be/src/modules/backup/backup-oauth.cli.ts](../src/modules/backup/backup-oauth.cli.ts) | 226 | OAuthConfigModule, main |
| [edutrack_be/src/modules/backup/backup-oauth.spec.ts](../src/modules/backup/backup-oauth.spec.ts) | 133 |  |
| [edutrack_be/src/modules/backup/backup-oauth.ts](../src/modules/backup/backup-oauth.ts) | 113 | OAuthSetupError, parseDesktopOAuthClient, validateOAuthCallback, updateOAuthEnv, OAuthCallback, OAuthEnvValues |
| [edutrack_be/src/modules/backup/backup.module.ts](../src/modules/backup/backup.module.ts) | 10 | BackupModule |
| [edutrack_be/src/modules/backup/backup.service.spec.ts](../src/modules/backup/backup.service.spec.ts) | 153 |  |
| [edutrack_be/src/modules/backup/backup.service.ts](../src/modules/backup/backup.service.ts) | 240 | BackupService |
| [edutrack_be/src/modules/backup/google-drive.service.spec.ts](../src/modules/backup/google-drive.service.spec.ts) | 206 |  |
| [edutrack_be/src/modules/backup/google-drive.service.ts](../src/modules/backup/google-drive.service.ts) | 303 | GoogleDriveService |
| [edutrack_be/src/modules/backup/index.ts](../src/modules/backup/index.ts) | 4 |  |
| [edutrack_be/src/modules/classes/attendance-tuition.ts](../src/modules/classes/attendance-tuition.ts) | 30 | resolveAttendanceTuition |
| [edutrack_be/src/modules/classes/classes-attendance-pricing.spec.ts](../src/modules/classes/classes-attendance-pricing.spec.ts) | 27 |  |
| [edutrack_be/src/modules/classes/classes-attendance-reset.spec.ts](../src/modules/classes/classes-attendance-reset.spec.ts) | 364 |  |
| [edutrack_be/src/modules/classes/classes-price-delete.spec.ts](../src/modules/classes/classes-price-delete.spec.ts) | 275 | query, fixture |
| [edutrack_be/src/modules/classes/classes-price-history.spec.ts](../src/modules/classes/classes-price-history.spec.ts) | 122 | fixture |
| [edutrack_be/src/modules/classes/classes-schedule-guard.spec.ts](../src/modules/classes/classes-schedule-guard.spec.ts) | 77 |  |
| [edutrack_be/src/modules/classes/classes-temporary-content.spec.ts](../src/modules/classes/classes-temporary-content.spec.ts) | 227 | fixture |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts) | 444 | ClassesController |
| [edutrack_be/src/modules/classes/classes.module.ts](../src/modules/classes/classes.module.ts) | 22 | ClassesModule |
| [edutrack_be/src/modules/classes/classes.service.ts](../src/modules/classes/classes.service.ts) | 3525 | ClassesService, ClassScheduleSlotResponse, LatestFixedScheduleResponse, ScheduleOverrideResponse, ClassSessionResponse, ClassResponse, ClassDetailResponse, ClassScheduleOverviewResponse, EnrollmentResponse, EnrollmentBulkError, EnrollmentBulkResponse, RemoveStudentsBulkResponse |
| [edutrack_be/src/modules/classes/dto/create-class.dto.ts](../src/modules/classes/dto/create-class.dto.ts) | 57 | CreateClassDto |
| [edutrack_be/src/modules/classes/dto/create-exam.dto.ts](../src/modules/classes/dto/create-exam.dto.ts) | 35 | CreateExamDto |
| [edutrack_be/src/modules/classes/dto/create-fixed-schedule.dto.ts](../src/modules/classes/dto/create-fixed-schedule.dto.ts) | 39 | ScheduleSlotDto, CreateFixedScheduleDto |
| [edutrack_be/src/modules/classes/dto/create-temporary-schedule.dto.ts](../src/modules/classes/dto/create-temporary-schedule.dto.ts) | 56 | CreateTemporaryScheduleDto |
| [edutrack_be/src/modules/classes/dto/enroll-existing-student.dto.ts](../src/modules/classes/dto/enroll-existing-student.dto.ts) | 7 | EnrollExistingStudentDto |
| [edutrack_be/src/modules/classes/dto/enroll-existing-students.dto.ts](../src/modules/classes/dto/enroll-existing-students.dto.ts) | 15 | EnrollExistingStudentsDto |
| [edutrack_be/src/modules/classes/dto/query-classes.dto.ts](../src/modules/classes/dto/query-classes.dto.ts) | 8 | QueryClassesDto |
| [edutrack_be/src/modules/classes/dto/remove-existing-students.dto.ts](../src/modules/classes/dto/remove-existing-students.dto.ts) | 15 | RemoveExistingStudentsDto |
| [edutrack_be/src/modules/classes/dto/resume-fixed-schedule.dto.spec.ts](../src/modules/classes/dto/resume-fixed-schedule.dto.spec.ts) | 48 |  |
| [edutrack_be/src/modules/classes/dto/resume-fixed-schedule.dto.ts](../src/modules/classes/dto/resume-fixed-schedule.dto.ts) | 22 | ResumeFixedScheduleDto |
| [edutrack_be/src/modules/classes/dto/save-class-session-content.dto.ts](../src/modules/classes/dto/save-class-session-content.dto.ts) | 37 | SaveClassSessionContentDto |
| [edutrack_be/src/modules/classes/dto/suspend-fixed-schedule.dto.ts](../src/modules/classes/dto/suspend-fixed-schedule.dto.ts) | 12 | SuspendFixedScheduleDto |
| [edutrack_be/src/modules/classes/dto/take-attendance-batch.dto.ts](../src/modules/classes/dto/take-attendance-batch.dto.ts) | 11 | TakeAttendanceBatchDto |
| [edutrack_be/src/modules/classes/dto/take-attendance.dto.ts](../src/modules/classes/dto/take-attendance.dto.ts) | 53 | TakeAttendanceRecordDto, TakeAttendanceDto, AttendanceScheduleEventType |
| [edutrack_be/src/modules/classes/dto/take-exam-scores-batch.dto.ts](../src/modules/classes/dto/take-exam-scores-batch.dto.ts) | 53 | ExamScoreEntryDto, TakeExamScoresBatchDto |
| [edutrack_be/src/modules/classes/dto/update-class.dto.ts](../src/modules/classes/dto/update-class.dto.ts) | 66 | UpdateClassDto |
| [edutrack_be/src/modules/classes/dto/update-enrollment-status.dto.ts](../src/modules/classes/dto/update-enrollment-status.dto.ts) | 13 | UpdateEnrollmentStatusDto |
| [edutrack_be/src/modules/classes/dto/update-exam.dto.ts](../src/modules/classes/dto/update-exam.dto.ts) | 5 | UpdateExamDto |
| [edutrack_be/src/modules/classes/dto/update-temporary-schedule.dto.ts](../src/modules/classes/dto/update-temporary-schedule.dto.ts) | 46 | UpdateTemporaryScheduleDto |
| [edutrack_be/src/modules/classes/listeners/class-enrollment.listener.ts](../src/modules/classes/listeners/class-enrollment.listener.ts) | 53 | ClassEnrollmentListener |
| [edutrack_be/src/modules/cloudinary/cloudinary.module.ts](../src/modules/cloudinary/cloudinary.module.ts) | 9 | CloudinaryModule |
| [edutrack_be/src/modules/cloudinary/cloudinary.service.ts](../src/modules/cloudinary/cloudinary.service.ts) | 276 | CloudinaryService, UploadImageFile, CloudinaryUploadResponse |
| [edutrack_be/src/modules/dashboard/dashboard-revenue.ts](../src/modules/dashboard/dashboard-revenue.ts) | 300 | normalizeMoney, statsGroup, revenueSource, buildDashboardRevenuePipeline, buildDashboardChartPipeline, toDashboardChart, toDashboardRevenueSummary, DashboardRevenuePeriod, DashboardRevenueAggregate, DashboardChartAggregate |
| [edutrack_be/src/modules/dashboard/dashboard.controller.ts](../src/modules/dashboard/dashboard.controller.ts) | 26 | DashboardController |
| [edutrack_be/src/modules/dashboard/dashboard.module.ts](../src/modules/dashboard/dashboard.module.ts) | 13 | DashboardModule |
| [edutrack_be/src/modules/dashboard/dashboard.service.spec.ts](../src/modules/dashboard/dashboard.service.spec.ts) | 165 | fixture |
| [edutrack_be/src/modules/dashboard/dashboard.service.ts](../src/modules/dashboard/dashboard.service.ts) | 384 | DashboardService |
| [edutrack_be/src/modules/dashboard/dto/query-dashboard-revenue.dto.ts](../src/modules/dashboard/dto/query-dashboard-revenue.dto.ts) | 11 | QueryDashboardRevenueDto |
| [edutrack_be/src/modules/invoice-template/constants/default-invoice-template.ts](../src/modules/invoice-template/constants/default-invoice-template.ts) | 36 | SYSTEM_INVOICE_TEMPLATE_ID, SYSTEM_INVOICE_TEMPLATE_VERSION, SYSTEM_INVOICE_TEMPLATE_HTML, SYSTEM_INVOICE_TEMPLATE_CSS, SYSTEM_INVOICE_TEMPLATE_EDITOR_DATA, SYSTEM_INVOICE_TEMPLATE |
| [edutrack_be/src/modules/invoice-template/constants/invoice-fields.ts](../src/modules/invoice-template/constants/invoice-fields.ts) | 124 | InvoiceFieldFormatter, InvoiceDynamicField, INVOICE_DYNAMIC_FIELDS, INVOICE_DYNAMIC_FIELD_MAP |
| [edutrack_be/src/modules/invoice-template/constants/invoice-regions.ts](../src/modules/invoice-template/constants/invoice-regions.ts) | 58 | invoiceRegionPlaceholder, INVOICE_REGIONS, InvoiceRegionKey, INVOICE_REGION_KEYS, INVOICE_REGION_CSS |
| [edutrack_be/src/modules/invoice-template/constants/legacy-invoice-template.ts](../src/modules/invoice-template/constants/legacy-invoice-template.ts) | 181 | SYSTEM_INVOICE_TEMPLATE_ID, SYSTEM_INVOICE_TEMPLATE_VERSION, SYSTEM_INVOICE_TEMPLATE_HTML, SYSTEM_INVOICE_TEMPLATE_CSS, SYSTEM_INVOICE_TEMPLATE_EDITOR_DATA, SYSTEM_INVOICE_TEMPLATE |
| [edutrack_be/src/modules/invoice-template/constants/preview-receipt.ts](../src/modules/invoice-template/constants/preview-receipt.ts) | 56 | PREVIEW_RECEIPT |
| [edutrack_be/src/modules/invoice-template/constants/system-invoice-v2.ts](../src/modules/invoice-template/constants/system-invoice-v2.ts) | 32 | SYSTEM_V2_HTML, SYSTEM_V2_CSS |
| [edutrack_be/src/modules/invoice-template/dto/create-invoice-template.dto.ts](../src/modules/invoice-template/dto/create-invoice-template.dto.ts) | 43 | CreateInvoiceTemplateDto |
| [edutrack_be/src/modules/invoice-template/dto/duplicate-invoice-template.dto.ts](../src/modules/invoice-template/dto/duplicate-invoice-template.dto.ts) | 15 | DuplicateInvoiceTemplateDto |
| [edutrack_be/src/modules/invoice-template/dto/preview-invoice-template.dto.ts](../src/modules/invoice-template/dto/preview-invoice-template.dto.ts) | 12 | PreviewInvoiceTemplateDto |
| [edutrack_be/src/modules/invoice-template/dto/query-invoice-images.dto.ts](../src/modules/invoice-template/dto/query-invoice-images.dto.ts) | 8 | QueryInvoiceImagesDto |
| [edutrack_be/src/modules/invoice-template/dto/update-invoice-template.dto.ts](../src/modules/invoice-template/dto/update-invoice-template.dto.ts) | 7 | UpdateInvoiceTemplateDto |
| [edutrack_be/src/modules/invoice-template/invoice-images.controller.ts](../src/modules/invoice-template/invoice-images.controller.ts) | 48 | InvoiceImagesController |
| [edutrack_be/src/modules/invoice-template/invoice-images.service.spec.ts](../src/modules/invoice-template/invoice-images.service.spec.ts) | 180 |  |
| [edutrack_be/src/modules/invoice-template/invoice-images.service.ts](../src/modules/invoice-template/invoice-images.service.ts) | 174 | InvoiceImagesService, INVOICE_IMAGE_MAX_SIZE |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.spec.ts](../src/modules/invoice-template/invoice-template.controller.spec.ts) | 118 |  |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts) | 112 | InvoiceTemplateController |
| [edutrack_be/src/modules/invoice-template/invoice-template.module.ts](../src/modules/invoice-template/invoice-template.module.ts) | 35 | InvoiceTemplateModule |
| [edutrack_be/src/modules/invoice-template/invoice-template.service.spec.ts](../src/modules/invoice-template/invoice-template.service.spec.ts) | 142 |  |
| [edutrack_be/src/modules/invoice-template/invoice-template.service.ts](../src/modules/invoice-template/invoice-template.service.ts) | 471 | InvoiceTemplateService, InvoiceTemplateResponse |
| [edutrack_be/src/modules/invoice-template/schemas/invoice-image.schema.ts](../src/modules/invoice-template/schemas/invoice-image.schema.ts) | 40 | InvoiceImage, InvoiceImageDocument, InvoiceImageSchema |
| [edutrack_be/src/modules/invoice-template/schemas/invoice-template.schema.ts](../src/modules/invoice-template/schemas/invoice-template.schema.ts) | 88 | InvoiceTemplate, InvoiceTemplateType, InvoiceTemplateStatus, InvoiceTemplateDocument, InvoiceTemplateSchema |
| [edutrack_be/src/modules/invoice-template/utils/region-renderer.spec.ts](../src/modules/invoice-template/utils/region-renderer.spec.ts) | 79 |  |
| [edutrack_be/src/modules/invoice-template/utils/region-renderer.ts](../src/modules/invoice-template/utils/region-renderer.ts) | 27 | renderRegionTemplate |
| [edutrack_be/src/modules/invoice-template/utils/sanitize-template.spec.ts](../src/modules/invoice-template/utils/sanitize-template.spec.ts) | 102 |  |
| [edutrack_be/src/modules/invoice-template/utils/sanitize-template.ts](../src/modules/invoice-template/utils/sanitize-template.ts) | 409 | sanitizeTemplateHtml, sanitizeTemplateCss, findDynamicFieldKeys, assertWhitelistedDynamicFields, stripForbiddenBlocks, sanitizeTag, sanitizeAttributes, sanitizeAttributeValue, sanitizeCssDeclarationBlock, sanitizeCssDeclaration, sanitizeCssSelector, isDangerousCssValue, isSafeUrl, escapeAttribute |
| [edutrack_be/src/modules/invoice-template/utils/template-renderer.ts](../src/modules/invoice-template/utils/template-renderer.ts) | 180 | renderInvoiceTemplateHtml, buildMockInvoiceRenderContext, resolveDynamicFieldValue, formatDynamicFieldValue, escapeHtml, InvoiceTemplateRenderContext |
| [edutrack_be/src/modules/mail/listeners/mail.listener.ts](../src/modules/mail/listeners/mail.listener.ts) | 35 | MailListener |
| [edutrack_be/src/modules/mail/mail.module.ts](../src/modules/mail/mail.module.ts) | 10 | MailModule |
| [edutrack_be/src/modules/mail/mail.service.ts](../src/modules/mail/mail.service.ts) | 160 | MailService |
| [edutrack_be/src/modules/push/push.controller.spec.ts](../src/modules/push/push.controller.spec.ts) | 271 |  |
| [edutrack_be/src/modules/push/push.controller.ts](../src/modules/push/push.controller.ts) | 66 | PushController |
| [edutrack_be/src/modules/push/push.module.ts](../src/modules/push/push.module.ts) | 13 | PushModule |
| [edutrack_be/src/modules/push/push.service.spec.ts](../src/modules/push/push.service.spec.ts) | 220 | createService |
| [edutrack_be/src/modules/push/push.service.ts](../src/modules/push/push.service.ts) | 196 | PushService, PushDeliveryResult |
| [edutrack_be/src/modules/receipts/dto/download-receipts.dto.ts](../src/modules/receipts/dto/download-receipts.dto.ts) | 15 | DownloadReceiptsDto |
| [edutrack_be/src/modules/receipts/dto/issue-receipt.dto.ts](../src/modules/receipts/dto/issue-receipt.dto.ts) | 141 | ReceiptExamRemarkDto, IssueReceiptDto, normalizeStringArray |
| [edutrack_be/src/modules/receipts/dto/query-billing.dto.ts](../src/modules/receipts/dto/query-billing.dto.ts) | 41 | QueryBillingDto, normalizeStringArray |
| [edutrack_be/src/modules/receipts/dto/query-receipts.dto.ts](../src/modules/receipts/dto/query-receipts.dto.ts) | 25 | QueryReceiptsDto |
| [edutrack_be/src/modules/receipts/dto/update-receipt-payment.dto.ts](../src/modules/receipts/dto/update-receipt-payment.dto.ts) | 43 | UpdateReceiptPaymentDto |
| [edutrack_be/src/modules/receipts/receipt-design.service.spec.ts](../src/modules/receipts/receipt-design.service.spec.ts) | 194 |  |
| [edutrack_be/src/modules/receipts/receipt-design.service.ts](../src/modules/receipts/receipt-design.service.ts) | 153 | ReceiptDesignService, record |
| [edutrack_be/src/modules/receipts/receipt-image-policy.ts](../src/modules/receipts/receipt-image-policy.ts) | 46 | receiptBuiltInImagePath, isReceiptCloudImage, isReceiptBrowserRequestAllowed, isAllowedHttpsHost |
| [edutrack_be/src/modules/receipts/receipt-pdf-download.spec.ts](../src/modules/receipts/receipt-pdf-download.spec.ts) | 123 |  |
| [edutrack_be/src/modules/receipts/receipt-pdf-download.ts](../src/modules/receipts/receipt-pdf-download.ts) | 107 | ReceiptPdfDownloadCache, isReceiptPdf, downloadStoredReceiptPdf |
| [edutrack_be/src/modules/receipts/receipt-pdf.service.spec.ts](../src/modules/receipts/receipt-pdf.service.spec.ts) | 52 |  |
| [edutrack_be/src/modules/receipts/receipt-pdf.service.ts](../src/modules/receipts/receipt-pdf.service.ts) | 1388 | ReceiptPdfService |
| [edutrack_be/src/modules/receipts/receipt-template.layout.ts](../src/modules/receipts/receipt-template.layout.ts) | 66 | renderReceiptPage, commentCard, ReceiptPageContent |
| [edutrack_be/src/modules/receipts/receipt-template.service.ts](../src/modules/receipts/receipt-template.service.ts) | 791 | ReceiptTemplateService, record |
| [edutrack_be/src/modules/receipts/receipt-template.styles.ts](../src/modules/receipts/receipt-template.styles.ts) | 392 | RECEIPT_TEMPLATE_CSS |
| [edutrack_be/src/modules/receipts/receipts-download.spec.ts](../src/modules/receipts/receipts-download.spec.ts) | 137 | fixture |
| [edutrack_be/src/modules/receipts/receipts-template-flow.spec.ts](../src/modules/receipts/receipts-template-flow.spec.ts) | 232 |  |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts) | 282 | ReceiptsController |
| [edutrack_be/src/modules/receipts/receipts.module.ts](../src/modules/receipts/receipts.module.ts) | 31 | ReceiptsModule |
| [edutrack_be/src/modules/receipts/receipts.service.ts](../src/modules/receipts/receipts.service.ts) | 3018 | ReceiptsService |
| [edutrack_be/src/modules/schedules/dto/check-schedule.dto.ts](../src/modules/schedules/dto/check-schedule.dto.ts) | 71 | CheckFixedScheduleDto, CheckTemporaryScheduleDto, ScheduleAvailabilityDto |
| [edutrack_be/src/modules/schedules/dto/query-teacher-week-schedule.dto.ts](../src/modules/schedules/dto/query-teacher-week-schedule.dto.ts) | 8 | QueryTeacherWeekScheduleDto |
| [edutrack_be/src/modules/schedules/push-reminder-store.service.ts](../src/modules/schedules/push-reminder-store.service.ts) | 63 | PushReminderStore |
| [edutrack_be/src/modules/schedules/schedule-conflict.engine.spec.ts](../src/modules/schedules/schedule-conflict.engine.spec.ts) | 334 |  |
| [edutrack_be/src/modules/schedules/schedule-conflict.engine.ts](../src/modules/schedules/schedule-conflict.engine.ts) | 391 | isStandaloneAction, dateKey, validDate, dayOfWeek, addDate, validateTime, overlaps, effectiveVersions, candidateEnd, firstOccurrence, fixedOnDate, sourceMatches, occupiedOnDate, conflict, checkFixed, resolveSource, checkTemporary, freeIntervals, TimeSlot, WeeklySlot, FixedVersion, TemporarySlot, ScheduleSnapshot, OccupiedSlot, ScheduleConflict, ConflictResult |
| [edutrack_be/src/modules/schedules/schedule-conflicts.service.spec.ts](../src/modules/schedules/schedule-conflicts.service.spec.ts) | 571 |  |
| [edutrack_be/src/modules/schedules/schedule-conflicts.service.ts](../src/modules/schedules/schedule-conflicts.service.ts) | 527 | ScheduleConflictsService |
| [edutrack_be/src/modules/schedules/schedules-cron.service.spec.ts](../src/modules/schedules/schedules-cron.service.spec.ts) | 329 | query |
| [edutrack_be/src/modules/schedules/schedules-cron.service.ts](../src/modules/schedules/schedules-cron.service.ts) | 253 | SchedulesCronService |
| [edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts) | 73 | SchedulesController |
| [edutrack_be/src/modules/schedules/schedules.module.ts](../src/modules/schedules/schedules.module.ts) | 38 | SchedulesModule |
| [edutrack_be/src/modules/schedules/schedules.service.spec.ts](../src/modules/schedules/schedules.service.spec.ts) | 354 | query, model, createService |
| [edutrack_be/src/modules/schedules/schedules.service.ts](../src/modules/schedules/schedules.service.ts) | 1093 | SchedulesService, TeacherScheduleClassResponse, TeacherScheduleDayResponse, TeacherScheduleEventType, TeacherScheduleEventResponse, TeacherWeekScheduleResponse |
| [edutrack_be/src/modules/schedules/schemas/push-reminder.schema.ts](../src/modules/schedules/schemas/push-reminder.schema.ts) | 26 | PushReminder, PushReminderDocument, PushReminderSchema |
| [edutrack_be/src/modules/school-management/enums/attendance-status.enum.ts](../src/modules/school-management/enums/attendance-status.enum.ts) | 7 | AttendanceStatus |
| [edutrack_be/src/modules/school-management/enums/attendance-type.enum.ts](../src/modules/school-management/enums/attendance-type.enum.ts) | 5 | AttendanceType |
| [edutrack_be/src/modules/school-management/enums/billing-status.enum.ts](../src/modules/school-management/enums/billing-status.enum.ts) | 9 | BillingStatus |
| [edutrack_be/src/modules/school-management/enums/class-status.enum.ts](../src/modules/school-management/enums/class-status.enum.ts) | 6 | ClassStatus |
| [edutrack_be/src/modules/school-management/enums/day-of-week.enum.ts](../src/modules/school-management/enums/day-of-week.enum.ts) | 12 | DayOfWeek, DAY_OF_WEEK_VALUES |
| [edutrack_be/src/modules/school-management/enums/enrollment-status.enum.ts](../src/modules/school-management/enums/enrollment-status.enum.ts) | 6 | EnrollmentStatus |
| [edutrack_be/src/modules/school-management/enums/gender.enum.ts](../src/modules/school-management/enums/gender.enum.ts) | 6 | Gender |
| [edutrack_be/src/modules/school-management/enums/index.ts](../src/modules/school-management/enums/index.ts) | 19 |  |
| [edutrack_be/src/modules/school-management/enums/notification-type.enum.ts](../src/modules/school-management/enums/notification-type.enum.ts) | 6 | NotificationType |
| [edutrack_be/src/modules/school-management/enums/payment-status.enum.ts](../src/modules/school-management/enums/payment-status.enum.ts) | 7 | PaymentStatus |
| [edutrack_be/src/modules/school-management/enums/receipt-pdf-status.enum.ts](../src/modules/school-management/enums/receipt-pdf-status.enum.ts) | 6 | ReceiptPdfStatus |
| [edutrack_be/src/modules/school-management/enums/receipt-reason.enum.ts](../src/modules/school-management/enums/receipt-reason.enum.ts) | 5 | ReceiptReason |
| [edutrack_be/src/modules/school-management/enums/receipt-scope.enum.ts](../src/modules/school-management/enums/receipt-scope.enum.ts) | 5 | ReceiptScope |
| [edutrack_be/src/modules/school-management/enums/schedule-override-action.enum.ts](../src/modules/school-management/enums/schedule-override-action.enum.ts) | 7 | ScheduleOverrideAction |
| [edutrack_be/src/modules/school-management/enums/schedule-type.enum.ts](../src/modules/school-management/enums/schedule-type.enum.ts) | 8 | ScheduleType |
| [edutrack_be/src/modules/school-management/enums/session-status.enum.ts](../src/modules/school-management/enums/session-status.enum.ts) | 6 | SessionStatus |
| [edutrack_be/src/modules/school-management/enums/student-status.enum.ts](../src/modules/school-management/enums/student-status.enum.ts) | 5 | StudentStatus |
| [edutrack_be/src/modules/school-management/enums/tuition-status.enum.ts](../src/modules/school-management/enums/tuition-status.enum.ts) | 6 | TuitionStatus |
| [edutrack_be/src/modules/school-management/enums/tuition-type.enum.ts](../src/modules/school-management/enums/tuition-type.enum.ts) | 10 | TuitionType |
| [edutrack_be/src/modules/school-management/schemas/attendance.schema.ts](../src/modules/school-management/schemas/attendance.schema.ts) | 96 | Attendance, AttendanceDocument, AttendanceSchema |
| [edutrack_be/src/modules/school-management/schemas/billing-cycle.schema.ts](../src/modules/school-management/schemas/billing-cycle.schema.ts) | 73 | BillingCycle, BillingCycleDocument, BillingCycleSchema |
| [edutrack_be/src/modules/school-management/schemas/class-enrollment.schema.ts](../src/modules/school-management/schemas/class-enrollment.schema.ts) | 69 | ClassEnrollment, ClassEnrollmentDocument, ClassEnrollmentSchema |
| [edutrack_be/src/modules/school-management/schemas/class-price-version.schema.ts](../src/modules/school-management/schemas/class-price-version.schema.ts) | 56 | ClassPriceVersion, ClassPriceVersionDocument, ClassPriceVersionSchema |
| [edutrack_be/src/modules/school-management/schemas/class-session.schema.ts](../src/modules/school-management/schemas/class-session.schema.ts) | 100 | ClassSession, ClassSessionDocument, ClassSessionSchema |
| [edutrack_be/src/modules/school-management/schemas/class.schema.ts](../src/modules/school-management/schemas/class.schema.ts) | 72 | Class, ClassDocument, ClassSchema |
| [edutrack_be/src/modules/school-management/schemas/exam-score.schema.ts](../src/modules/school-management/schemas/exam-score.schema.ts) | 66 | ExamScore, ExamScoreDocument, ExamScoreSchema |
| [edutrack_be/src/modules/school-management/schemas/exam.schema.ts](../src/modules/school-management/schemas/exam.schema.ts) | 63 | Exam, ExamDocument, ExamSchema |
| [edutrack_be/src/modules/school-management/schemas/index.ts](../src/modules/school-management/schemas/index.ts) | 15 |  |
| [edutrack_be/src/modules/school-management/schemas/notification.schema.ts](../src/modules/school-management/schemas/notification.schema.ts) | 63 | Notification, NotificationDocument, NotificationSchema |
| [edutrack_be/src/modules/school-management/schemas/receipt-template-snapshot.schema.ts](../src/modules/school-management/schemas/receipt-template-snapshot.schema.ts) | 27 | ReceiptTemplateSnapshot, ReceiptTemplateSnapshotSchema |
| [edutrack_be/src/modules/school-management/schemas/receipt.schema.ts](../src/modules/school-management/schemas/receipt.schema.ts) | 492 | ReceiptStudentSnapshot, ReceiptTeacherSnapshot, ReceiptClassSnapshot, ReceiptSessionSnapshot, ReceiptExamSnapshot, Receipt, ReceiptStudentSnapshotSchema, ReceiptTeacherSnapshotSchema, ReceiptClassSnapshotSchema, ReceiptSessionSnapshotSchema, ReceiptExamSnapshotSchema, ReceiptDocument, ReceiptSchema |
| [edutrack_be/src/modules/school-management/schemas/schedule-override.schema.ts](../src/modules/school-management/schemas/schedule-override.schema.ts) | 70 | ScheduleOverride, ScheduleOverrideDocument, ScheduleOverrideSchema |
| [edutrack_be/src/modules/school-management/schemas/schedule-version.schema.ts](../src/modules/school-management/schemas/schedule-version.schema.ts) | 83 | ScheduleSlot, ScheduleVersion, ScheduleSlotSchema, ScheduleVersionDocument, ScheduleVersionSchema |
| [edutrack_be/src/modules/school-management/schemas/student.schema.ts](../src/modules/school-management/schemas/student.schema.ts) | 89 | StudentParent, Student, StudentParentSchema, StudentDocument, StudentSchema |
| [edutrack_be/src/modules/school-management/schemas/tuition-entry.schema.ts](../src/modules/school-management/schemas/tuition-entry.schema.ts) | 159 | TuitionEntry, TuitionEntryDocument, TuitionEntrySchema |
| [edutrack_be/src/modules/school-management/school-management.module.ts](../src/modules/school-management/school-management.module.ts) | 56 | SchoolManagementModule |
| [edutrack_be/src/modules/students/dto/bulk-delete-students.dto.ts](../src/modules/students/dto/bulk-delete-students.dto.ts) | 20 | BulkDeleteStudentsDto |
| [edutrack_be/src/modules/students/dto/create-student.dto.ts](../src/modules/students/dto/create-student.dto.ts) | 86 | StudentParentDto, CreateStudentDto |
| [edutrack_be/src/modules/students/dto/delete-student.dto.ts](../src/modules/students/dto/delete-student.dto.ts) | 13 | DeleteStudentDto, DeleteStudentMode |
| [edutrack_be/src/modules/students/dto/query-students.dto.ts](../src/modules/students/dto/query-students.dto.ts) | 60 | QueryStudentsDto, STUDENT_SORT_FIELDS, SORT_ORDERS, StudentSortField, SortOrder |
| [edutrack_be/src/modules/students/dto/update-student.dto.ts](../src/modules/students/dto/update-student.dto.ts) | 67 | UpdateStudentDto |
| [edutrack_be/src/modules/students/students-pagination.spec.ts](../src/modules/students/students-pagination.spec.ts) | 75 |  |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts) | 147 | StudentsController |
| [edutrack_be/src/modules/students/students.module.ts](../src/modules/students/students.module.ts) | 14 | StudentsModule |
| [edutrack_be/src/modules/students/students.service.ts](../src/modules/students/students.service.ts) | 1889 | StudentsService, StudentResponse, StudentImportError, StudentImportResult, StudentBulkDeleteError, StudentBulkDeleteResult, StudentImportFile |
| [edutrack_be/src/modules/users/bank-directory.service.spec.ts](../src/modules/users/bank-directory.service.spec.ts) | 202 |  |
| [edutrack_be/src/modules/users/bank-directory.service.ts](../src/modules/users/bank-directory.service.ts) | 370 | BankDirectoryService, normalizeBank, isAllowedBankLogoUrl, isRecord, stringValue, maskAccountNumber, quotedLogValue, safeEndpoint, PaymentBank, BankAccountLookup |
| [edutrack_be/src/modules/users/dto/change-password.dto.ts](../src/modules/users/dto/change-password.dto.ts) | 14 | ChangePasswordDto |
| [edutrack_be/src/modules/users/dto/lookup-bank-account.dto.ts](../src/modules/users/dto/lookup-bank-account.dto.ts) | 16 | LookupBankAccountDto |
| [edutrack_be/src/modules/users/dto/push-subscription.dto.spec.ts](../src/modules/users/dto/push-subscription.dto.spec.ts) | 65 |  |
| [edutrack_be/src/modules/users/dto/push-subscription.dto.ts](../src/modules/users/dto/push-subscription.dto.ts) | 81 | PushEndpointDto, PushSubscriptionKeysDto, PushSubscriptionDto, isSupportedPushEndpoint |
| [edutrack_be/src/modules/users/dto/update-profile.dto.ts](../src/modules/users/dto/update-profile.dto.ts) | 60 | UpdateProfileDto |
| [edutrack_be/src/modules/users/payment-qr.constants.ts](../src/modules/users/payment-qr.constants.ts) | 5 | PAYMENT_QR_INFO_NOT_FOUND_CODE, PAYMENT_QR_INFO_NOT_FOUND_MESSAGE |
| [edutrack_be/src/modules/users/schemas/user.schema.ts](../src/modules/users/schemas/user.schema.ts) | 134 | User, UserRole, UserDocument, UserSchema |
| [edutrack_be/src/modules/users/types/push-device.type.ts](../src/modules/users/types/push-device.type.ts) | 28 | PushDeviceType, PushDeviceInfo, StoredPushSubscription, PushDeviceSummary |
| [edutrack_be/src/modules/users/types/safe-user.type.ts](../src/modules/users/types/safe-user.type.ts) | 24 | SafeUser |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts) | 195 | UsersController |
| [edutrack_be/src/modules/users/users.module.ts](../src/modules/users/users.module.ts) | 19 | UsersModule |
| [edutrack_be/src/modules/users/users.push.spec.ts](../src/modules/users/users.push.spec.ts) | 87 | createService |
| [edutrack_be/src/modules/users/users.service.spec.ts](../src/modules/users/users.service.spec.ts) | 281 | createUser, createService |
| [edutrack_be/src/modules/users/users.service.ts](../src/modules/users/users.service.ts) | 614 | UsersService, isValidQrAccountIdentifier, createPaymentQrTrace, maskAccountNumber |
| [edutrack_be/src/modules/users/utils/push-device.spec.ts](../src/modules/users/utils/push-device.spec.ts) | 131 |  |
| [edutrack_be/src/modules/users/utils/push-device.ts](../src/modules/users/utils/push-device.ts) | 122 | describePushDevice, isoDate, summarizePushDevices, pushDeviceId |
| [edutrack_be/src/modules/users/utils/vietqr-parser.spec.ts](../src/modules/users/utils/vietqr-parser.spec.ts) | 66 | tlv |
| [edutrack_be/src/modules/users/utils/vietqr-parser.ts](../src/modules/users/utils/vietqr-parser.ts) | 137 | parseVietQrPaymentInfo, parseVietQrQuickLink, normalizeAccountName, parseTlv, findField, VietQrPaymentInfo |
| [edutrack_be/test/app.e2e-spec.ts](../test/app.e2e-spec.ts) | 30 |  |
| [edutrack_be/test/class-price-delete.integration-spec.ts](../test/class-price-delete.integration-spec.ts) | 202 |  |
| [edutrack_be/test/dashboard-revenue.integration-spec.ts](../test/dashboard-revenue.integration-spec.ts) | 335 | legacySummary |
| [edutrack_be/test/jest-e2e.json](../test/jest-e2e.json) | 10 |  |
| [edutrack_be/test/jest-push-integration.json](../test/jest-push-integration.json) | 23 |  |
| [edutrack_be/test/jest-schedule-integration.json](../test/jest-schedule-integration.json) | 25 |  |
| [edutrack_be/test/push-storage.integration-spec.ts](../test/push-storage.integration-spec.ts) | 295 |  |
| [edutrack_be/test/schedule-revoke.integration-spec.ts](../test/schedule-revoke.integration-spec.ts) | 502 |  |
| [edutrack_be/test/schedule-ui-smoke.cjs](../test/schedule-ui-smoke.cjs) | 129 | main |
| [edutrack_be/tsconfig.build.json](../tsconfig.build.json) | 5 |  |
| [edutrack_be/tsconfig.json](../tsconfig.json) | 26 |  |
| [edutrack_fe/.gitignore](../../edutrack_fe/.gitignore) | 44 |  |
| [edutrack_fe/app/(auth)/forgot-password/page.tsx](../../edutrack_fe/app/(auth)/forgot-password/page.tsx) | 38 | ForgotPasswordPage |
| [edutrack_fe/app/(auth)/login/page.tsx](../../edutrack_fe/app/(auth)/login/page.tsx) | 15 | LoginPage |
| [edutrack_fe/app/(auth)/register/page.tsx](../../edutrack_fe/app/(auth)/register/page.tsx) | 15 | RegisterPage |
| [edutrack_fe/app/(auth)/verify-otp/page.tsx](../../edutrack_fe/app/(auth)/verify-otp/page.tsx) | 26 | VerifyOtpPage |
| [edutrack_fe/app/(dashboard)/classes/[classId]/page.tsx](../../edutrack_fe/app/(dashboard)/classes/[classId]/page.tsx) | 10 | ClassDetailRoute |
| [edutrack_fe/app/(dashboard)/classes/page.tsx](../../edutrack_fe/app/(dashboard)/classes/page.tsx) | 6 | ClassesPage |
| [edutrack_fe/app/(dashboard)/dashboard/page.tsx](../../edutrack_fe/app/(dashboard)/dashboard/page.tsx) | 6 | DashboardPage |
| [edutrack_fe/app/(dashboard)/layout.tsx](../../edutrack_fe/app/(dashboard)/layout.tsx) | 19 | DashboardGroupLayout, metadata |
| [edutrack_fe/app/(dashboard)/notifications/page.tsx](../../edutrack_fe/app/(dashboard)/notifications/page.tsx) | 27 | NotificationsPage |
| [edutrack_fe/app/(dashboard)/profile/page.tsx](../../edutrack_fe/app/(dashboard)/profile/page.tsx) | 6 | ProfileRoute |
| [edutrack_fe/app/(dashboard)/schedule/page.tsx](../../edutrack_fe/app/(dashboard)/schedule/page.tsx) | 6 | SchedulePage |
| [edutrack_fe/app/(dashboard)/settings/invoice-template/layout.tsx](../../edutrack_fe/app/(dashboard)/settings/invoice-template/layout.tsx) | 11 | InvoiceTemplateLayout |
| [edutrack_fe/app/(dashboard)/settings/invoice-template/page.tsx](../../edutrack_fe/app/(dashboard)/settings/invoice-template/page.tsx) | 6 | InvoiceTemplatePage |
| [edutrack_fe/app/(dashboard)/students/page.tsx](../../edutrack_fe/app/(dashboard)/students/page.tsx) | 6 | StudentsPage |
| [edutrack_fe/app/(dashboard)/upload/page.tsx](../../edutrack_fe/app/(dashboard)/upload/page.tsx) | 11 | UploadPage, metadata |
| [edutrack_fe/app/(dashboard)/upload/upload-page-content.tsx](../../edutrack_fe/app/(dashboard)/upload/upload-page-content.tsx) | 121 | UploadPageContent |
| [edutrack_fe/app/(public)/about/page.tsx](../../edutrack_fe/app/(public)/about/page.tsx) | 34 | AboutPage, metadata |
| [edutrack_fe/app/(public)/layout.tsx](../../edutrack_fe/app/(public)/layout.tsx) | 45 | PublicLayout |
| [edutrack_fe/app/(public)/privacy/page.tsx](../../edutrack_fe/app/(public)/privacy/page.tsx) | 39 | PrivacyPage, metadata |
| [edutrack_fe/app/(public)/terms/page.tsx](../../edutrack_fe/app/(public)/terms/page.tsx) | 34 | TermsPage, metadata |
| [edutrack_fe/app/globals.css](../../edutrack_fe/app/globals.css) | 394 |  |
| [edutrack_fe/app/layout.tsx](../../edutrack_fe/app/layout.tsx) | 89 | RootLayout, metadata, viewport |
| [edutrack_fe/app/offline/page.tsx](../../edutrack_fe/app/offline/page.tsx) | 79 | OfflinePage |
| [edutrack_fe/app/page.tsx](../../edutrack_fe/app/page.tsx) | 6 | Home |
| [edutrack_fe/app/pwa.css](../../edutrack_fe/app/pwa.css) | 180 |  |
| [edutrack_fe/app/robots.ts](../../edutrack_fe/app/robots.ts) | 25 | robots |
| [edutrack_fe/app/sitemap.ts](../../edutrack_fe/app/sitemap.ts) | 38 | sitemap |
| [edutrack_fe/components/auth/auth-shell.module.css](../../edutrack_fe/components/auth/auth-shell.module.css) | 33 |  |
| [edutrack_fe/components/auth/auth-shell.tsx](../../edutrack_fe/components/auth/auth-shell.tsx) | 180 | AuthShell |
| [edutrack_fe/components/auth/forgot-password-form.tsx](../../edutrack_fe/components/auth/forgot-password-form.tsx) | 337 | ForgotPasswordForm |
| [edutrack_fe/components/auth/login-form.tsx](../../edutrack_fe/components/auth/login-form.tsx) | 209 | LoginForm |
| [edutrack_fe/components/auth/otp-code-input.tsx](../../edutrack_fe/components/auth/otp-code-input.tsx) | 146 | OtpCodeInput |
| [edutrack_fe/components/auth/register-form.tsx](../../edutrack_fe/components/auth/register-form.tsx) | 142 | RegisterForm |
| [edutrack_fe/components/auth/verify-otp-form.tsx](../../edutrack_fe/components/auth/verify-otp-form.tsx) | 251 | getRemainingSeconds, formatCountdown, VerifyOtpForm |
| [edutrack_fe/components/classes/attendance/attendance-action-bar.tsx](../../edutrack_fe/components/classes/attendance/attendance-action-bar.tsx) | 53 | AttendanceActionBar |
| [edutrack_fe/components/classes/attendance/attendance-legend.tsx](../../edutrack_fe/components/classes/attendance/attendance-legend.tsx) | 32 | AttendanceLegend |
| [edutrack_fe/components/classes/attendance/attendance-table.tsx](../../edutrack_fe/components/classes/attendance/attendance-table.tsx) | 228 | AttendanceTable, displayDateForLabel |
| [edutrack_fe/components/classes/class-attendance-tab.module.css](../../edutrack_fe/components/classes/class-attendance-tab.module.css) | 215 |  |
| [edutrack_fe/components/classes/class-attendance-tab.tsx](../../edutrack_fe/components/classes/class-attendance-tab.tsx) | 377 | ClassAttendanceTab, getApiErrorMessage |
| [edutrack_fe/components/classes/class-schedule-parts.tsx](../../edutrack_fe/components/classes/class-schedule-parts.tsx) | 1508 | SummaryItem, CurrentFixedSchedule, WeekCalendar, DayHeader, PeriodHeader, CalendarCell, ScheduleEventCard, TemporarySchedulePanel, LessonAdjustmentControls, CalendarSkeleton, SelectField, DateField, TimeField, buildFixedFormFromSchedule, buildTemporaryFormFromSchedule, buildTemporaryFormFromEvent, validateFixedSchedule, buildTemporaryPayload, formatTemporarySchedule, getActionLabel, getTemporaryIcon, getEventStyle, getEventIcon, getEventLabel, formatTimeRange, getLessonContent, getCalendarCellKey, compareEventsByStartTime, getTimeOrderValue, getSessionPeriod, getSessionPeriodIcon, mapEventTypeToScheduleType, isStandaloneTemporaryAction, getTemporaryScheduleIdFromEvent, isTemporaryScheduleInWeek, buildWeekDays, formatDate, toDateInputValue, normalizeTimeInput, normalizeTimeOnBlur, getCurrentWeekStartKey, getWeekStartKey, addDaysToDateKey, isToday, parseVietnamDateKey, getVietnamDayOfWeek, toVietnamDateKey, addDays, getDayLabel, FixedScheduleForm, TemporaryScheduleForm, LessonContentForm, ScheduleConfirmAction, SelectOption, SessionPeriodValue, SchedulePeriod, emptySlot, initialFixedForm, initialTemporaryForm, initialLessonForm, dayOptions, actionOptions, calendarPeriods, unknownPeriod |
| [edutrack_fe/components/classes/class-schedule-tab.module.css](../../edutrack_fe/components/classes/class-schedule-tab.module.css) | 1296 |  |
| [edutrack_fe/components/classes/class-schedule-tab.tsx](../../edutrack_fe/components/classes/class-schedule-tab.tsx) | 1616 | ClassScheduleTab |
| [edutrack_fe/components/classes/class-tuition-tab.tsx](../../edutrack_fe/components/classes/class-tuition-tab.tsx) | 1140 | downloadBlobFile, ClassTuitionTab, ReceiptPreviewDialog, PriceSettingsPanel, PriceDateField |
| [edutrack_fe/components/classes/classroom-detail-page.tsx](../../edutrack_fe/components/classes/classroom-detail-page.tsx) | 546 | ClassroomDetailPage, buildClassFormFromClass, buildClassColorUsages |
| [edutrack_fe/components/classes/classroom-detail-tabs.tsx](../../edutrack_fe/components/classes/classroom-detail-tabs.tsx) | 791 | ClassroomDetailTabs, StudentActionMenu, StudentsTab, StudentIdentity, FutureTab |
| [edutrack_fe/components/classes/classroom-manager.module.css](../../edutrack_fe/components/classes/classroom-manager.module.css) | 1507 |  |
| [edutrack_fe/components/classes/classroom-types.ts](../../edutrack_fe/components/classes/classroom-types.ts) | 125 | buildStudentPayload, buildStudentFormFromStudent, toDateInputValue, Notice, ClassFormState, StudentFormState, initialClassForm, initialStudentForm |
| [edutrack_fe/components/classes/classroom-ui.tsx](../../edutrack_fe/components/classes/classroom-ui.tsx) | 400 | Modal, ConfirmDialog, NoticeBanner, getNoticeToastConfig, InlineLoading, EmptyState, TextInput, TextArea, PrimaryAction, SecondaryAction, StudentAvatar |
| [edutrack_fe/components/classes/classroom-utils.ts](../../edutrack_fe/components/classes/classroom-utils.ts) | 541 | formatMoney, formatCurrencyInput, parseCurrencyInput, getVietnamTodayInputDate, toVietnamDateInputValue, getCurrencyDigits, formatCurrencyDigits, getErrorMessage, normalizeClassColorHex, getClassColorHex, getClassColorLabel, getSuggestedClassColors, buildAdaptiveClassColorCandidates, getClassColorIndexForHue, getGeneratedColorLabel, getClassColorTheme, mixHexColor, hexToRgb, getPerceptualColorDistance, rgbToOklab, rgbToHsl, hslToHex, normalizeHue, getCircularHueDistance, rgbToHex, getGenderLabel, getStudentAvatar, getDefaultAvatarByGender, normalizeVisibleText, DEFAULT_BOY_AVATAR_URL, DEFAULT_GIRL_AVATAR_URL, DEFAULT_CLASS_IMAGE_URL, CLASS_COLOR_OPTIONS, ClassColorSuggestion, CLASS_COLOR_SUGGESTION_OPTIONS, DEFAULT_CLASS_COLOR_HEX |
| [edutrack_fe/components/classes/classrooms-page.tsx](../../edutrack_fe/components/classes/classrooms-page.tsx) | 512 | ClassroomsPage, buildClassColorUsages, ClassroomToolbar, ClassroomGrid, ClassroomGridItem, ClassroomGridSkeleton, getStatusLabel, getStatusClassName, getLatestScheduleText, formatScheduleSlot, getDayLabel |
| [edutrack_fe/components/classes/create-class-modal.tsx](../../edutrack_fe/components/classes/create-class-modal.tsx) | 639 | CurrencyInput, CreateClassModal, EditClassModal, ClassFormModal, ClassImagePicker, ClassColorPicker, ClassStatusPicker, ClassColorUsage |
| [edutrack_fe/components/classes/exam/class-exam-tab.tsx](../../edutrack_fe/components/classes/exam/class-exam-tab.tsx) | 534 | ClassExamTab, getApiErrorMessage, sortExamsByDate |
| [edutrack_fe/components/classes/exam/exam-create-modal.tsx](../../edutrack_fe/components/classes/exam/exam-create-modal.tsx) | 199 | ExamCreateModal |
| [edutrack_fe/components/classes/exam/exam-desktop-table.tsx](../../edutrack_fe/components/classes/exam/exam-desktop-table.tsx) | 147 | ExamDesktopTable |
| [edutrack_fe/components/classes/exam/exam-evidence-modal.tsx](../../edutrack_fe/components/classes/exam/exam-evidence-modal.tsx) | 168 | ExamEvidenceModal |
| [edutrack_fe/components/classes/exam/exam-mobile-list.tsx](../../edutrack_fe/components/classes/exam/exam-mobile-list.tsx) | 186 | ExamMobileList |
| [edutrack_fe/components/classes/exam/exam-sheet.module.css](../../edutrack_fe/components/classes/exam/exam-sheet.module.css) | 310 |  |
| [edutrack_fe/components/classes/receipt-template-picker.tsx](../../edutrack_fe/components/classes/receipt-template-picker.tsx) | 122 | ReceiptTemplatePicker |
| [edutrack_fe/components/classes/schedule-history-modal.tsx](../../edutrack_fe/components/classes/schedule-history-modal.tsx) | 251 | versionStatus, ScheduleHistoryModal |
| [edutrack_fe/components/classes/student-detail-modal.tsx](../../edutrack_fe/components/classes/student-detail-modal.tsx) | 541 | StudentDetailModal, StudentReceiptContent, DetailTabButton, MiniMetric, PaymentStatusPill, getPaymentLabel, getStudentReceiptFilterOptions, filterStudentReceipts, getReceiptClassSnapshots, SectionTitle, formatDate |
| [edutrack_fe/components/classes/student-form-fields.tsx](../../edutrack_fe/components/classes/student-form-fields.tsx) | 355 | StudentFormFields, StudentFormSelect |
| [edutrack_fe/components/classes/student-picker-modal.tsx](../../edutrack_fe/components/classes/student-picker-modal.tsx) | 445 | StudentPickerModal, StudentOption |
| [edutrack_fe/components/classes/student-profile-panel.tsx](../../edutrack_fe/components/classes/student-profile-panel.tsx) | 242 | StudentIdentityPanel, StudentProfileContent, StudentStatus, ProfileSection, DetailItem, formatProfileDate |
| [edutrack_fe/components/classes/tuition/billing-student-list.tsx](../../edutrack_fe/components/classes/tuition/billing-student-list.tsx) | 160 | BillingStudentList |
| [edutrack_fe/components/classes/tuition/price-history-modal.tsx](../../edutrack_fe/components/classes/tuition/price-history-modal.tsx) | 203 | PriceHistoryModal |
| [edutrack_fe/components/classes/tuition/receipt-dialogs.tsx](../../edutrack_fe/components/classes/tuition/receipt-dialogs.tsx) | 1115 | IssueReceiptModal, getReceiptPreviewLoadingHtml, getReceiptPreviewErrorHtml, PaymentModal, SelectField, CurrencyField, SummaryLine, StatusPill, getTuitionEntriesPeriod, getTuitionEntryLessonText, uniqueNonEmpty, toDateInputValue, buildPriceForm, formatDateInput, handleProofFile, formatDate, BillingFilterState, IssueFormState, PaymentFormState, PriceFormState, SelectOption, IssueMode, initialFilters, initialIssueForm, BULK_RECEIPT_DOWNLOAD_ID |
| [edutrack_fe/components/classes/tuition/receipt-history.tsx](../../edutrack_fe/components/classes/tuition/receipt-history.tsx) | 609 | ReceiptHistory, ReceiptActions, SelectField, StatusPill, IconButton, getReceiptPeriodOptions, getReceiptPeriodSummary, getReceiptPeriodKey, toDateInputValue, formatDate, getPaymentLabel, getPaymentTone |
| [edutrack_fe/components/classes/tuition/tuition-metric.tsx](../../edutrack_fe/components/classes/tuition/tuition-metric.tsx) | 66 | TuitionMetric |
| [edutrack_fe/components/classes/use-deferred-class-image-upload.ts](../../edutrack_fe/components/classes/use-deferred-class-image-upload.ts) | 95 | useDeferredClassImageUpload |
| [edutrack_fe/components/classes/use-deferred-student-avatar-upload.ts](../../edutrack_fe/components/classes/use-deferred-student-avatar-upload.ts) | 79 | useDeferredStudentAvatarUpload |
| [edutrack_fe/components/dashboard/dashboard-overview.tsx](../../edutrack_fe/components/dashboard/dashboard-overview.tsx) | 991 | DashboardOverview, StatsGrid, TodayLessonsPanel, TodayLessonItem, RevenuePanel, RevenueMetric, PendingPaymentsPanel, PendingPaymentItem, PanelHeader, StatusBadge, EmptyState, ErrorPanel, DashboardSkeleton, getLessonStatusTone, getPaymentLabel, getPaymentTone, formatDate, formatCurrentMonthLabel, getInitial |
| [edutrack_fe/components/dashboard/dashboard-welcome-panel.tsx](../../edutrack_fe/components/dashboard/dashboard-welcome-panel.tsx) | 159 | WelcomePanel |
| [edutrack_fe/components/dashboard/feature-placeholder.tsx](../../edutrack_fe/components/dashboard/feature-placeholder.tsx) | 50 | FeaturePlaceholder |
| [edutrack_fe/components/dashboard/yearly-revenue-chart.tsx](../../edutrack_fe/components/dashboard/yearly-revenue-chart.tsx) | 417 | YearlyRevenueChart, getChartAxisMax, formatAxisMoney, formatCompactMoney, trimDecimal |
| [edutrack_fe/components/invoice-designer/component-sidebar.tsx](../../edutrack_fe/components/invoice-designer/component-sidebar.tsx) | 91 | ComponentSidebar |
| [edutrack_fe/components/invoice-designer/configs/blocks.config.ts](../../edutrack_fe/components/invoice-designer/configs/blocks.config.ts) | 106 | registerBlocks, BASIC_BLOCKS |
| [edutrack_fe/components/invoice-designer/configs/grapesjs.config.ts](../../edutrack_fe/components/invoice-designer/configs/grapesjs.config.ts) | 259 | getInvoicePage, documentScroll, stableResizeOptions, configureInvoiceEditor, invoiceEditorConfig, A4_WIDTH, A4_HEIGHT, PAGE_CSS |
| [edutrack_fe/components/invoice-designer/configs/project-safety.ts](../../edutrack_fe/components/invoice-designer/configs/project-safety.ts) | 304 | safeImageUrl, record, safeStyle, safeCss, declarationStyle, safeAttributes, safeHtml, safeComponent, safeSelectors, safeStyles, safeProject |
| [edutrack_fe/components/invoice-designer/configs/regions.config.ts](../../edutrack_fe/components/invoice-designer/configs/regions.config.ts) | 91 | registerRegions, lockRegionContents, REGION_EDITOR_CSS |
| [edutrack_fe/components/invoice-designer/designer-dialogs.tsx](../../edutrack_fe/components/invoice-designer/designer-dialogs.tsx) | 171 | DialogFocus, SaveTemplateDialog |
| [edutrack_fe/components/invoice-designer/designer-toolbar.tsx](../../edutrack_fe/components/invoice-designer/designer-toolbar.tsx) | 258 | ToolButton, DesignerToolbar |
| [edutrack_fe/components/invoice-designer/image-library-dialog.tsx](../../edutrack_fe/components/invoice-designer/image-library-dialog.tsx) | 284 | ImageLibraryDialog |
| [edutrack_fe/components/invoice-designer/invoice-canvas.tsx](../../edutrack_fe/components/invoice-designer/invoice-canvas.tsx) | 179 | InvoiceCanvas |
| [edutrack_fe/components/invoice-designer/invoice-designer-loader.tsx](../../edutrack_fe/components/invoice-designer/invoice-designer-loader.tsx) | 20 | InvoiceDesignerLoader |
| [edutrack_fe/components/invoice-designer/invoice-designer.module.css](../../edutrack_fe/components/invoice-designer/invoice-designer.module.css) | 771 |  |
| [edutrack_fe/components/invoice-designer/invoice-designer.tsx](../../edutrack_fe/components/invoice-designer/invoice-designer.tsx) | 242 | InvoiceDesigner |
| [edutrack_fe/components/invoice-designer/property-panel.tsx](../../edutrack_fe/components/invoice-designer/property-panel.tsx) | 364 | PropertyPanel |
| [edutrack_fe/components/invoice-designer/template-preview-dialog.tsx](../../edutrack_fe/components/invoice-designer/template-preview-dialog.tsx) | 54 | TemplatePreviewDialog |
| [edutrack_fe/components/invoice-designer/use-invoice-designer.ts](../../edutrack_fe/components/invoice-designer/use-invoice-designer.ts) | 346 | errorMessage, sortTemplates, useInvoiceDesigner |
| [edutrack_fe/components/layout/dashboard-shell.tsx](../../edutrack_fe/components/layout/dashboard-shell.tsx) | 851 | useDashboardUser, useDashboardSession, DashboardShell, MobileBottomNavigation, isUnauthorized, Sidebar, SidebarGroup, useScrollDirection, Header, formatHeaderDate |
| [edutrack_fe/components/media/media-history.tsx](../../edutrack_fe/components/media/media-history.tsx) | 118 | MediaHistory |
| [edutrack_fe/components/media/media-trim-slider.tsx](../../edutrack_fe/components/media/media-trim-slider.tsx) | 110 | formatDuration, MediaTrimSlider |
| [edutrack_fe/components/media/media-upload-board.tsx](../../edutrack_fe/components/media/media-upload-board.tsx) | 525 | formatFileSize, writeString, encodeWav, MediaUploadBoard |
| [edutrack_fe/components/notifications/push-device-list.tsx](../../edutrack_fe/components/notifications/push-device-list.tsx) | 72 | updatedAt, PushDeviceList |
| [edutrack_fe/components/notifications/push-notification-panel.module.css](../../edutrack_fe/components/notifications/push-notification-panel.module.css) | 32 |  |
| [edutrack_fe/components/notifications/push-notification-panel.tsx](../../edutrack_fe/components/notifications/push-notification-panel.tsx) | 140 | PushNotificationPanel |
| [edutrack_fe/components/profile/profile-bank-select.tsx](../../edutrack_fe/components/profile/profile-bank-select.tsx) | 69 | ProfileBankSelect |
| [edutrack_fe/components/profile/profile-page.tsx](../../edutrack_fe/components/profile/profile-page.tsx) | 851 | ProfilePage, ImagePreviewDialog, isPaymentQrInfoNotFoundError, getPaymentQrWarningDescription, normalizeBankAccountNumber |
| [edutrack_fe/components/profile/profile-qr-crop.tsx](../../edutrack_fe/components/profile/profile-qr-crop.tsx) | 324 | QrCropBox, CropHandle, QrCropToolbar, getEdgeHandleClassName, getCornerHandleClassName, getCropHandleLabel, normalizeQrCrop, resizeQrCrop, clampNumber, QrCropState |
| [edutrack_fe/components/profile/profile-sections.tsx](../../edutrack_fe/components/profile/profile-sections.tsx) | 808 | TeacherProfileCard, ProfileEditFields, ProfileReadonlyFields, ReadonlyItem, PaymentQrPanel, PasswordPanel, PasswordInput, SystemSettingsPanel, INITIAL_QR_CROP, PasswordFormState |
| [edutrack_fe/components/profile/profile-utils.ts](../../edutrack_fe/components/profile/profile-utils.ts) | 250 | buildProfileForm, buildProfilePayload, getConfirmConfig, createCroppedQrFile, decodeQrContent, loadImageFromFile, getCanvasOutputType, formatFileSize, ProfileFormState, ConfirmAction, ConfirmDialogConfig |
| [edutrack_fe/components/public/information-page.tsx](../../edutrack_fe/components/public/information-page.tsx) | 25 | InformationPage |
| [edutrack_fe/components/pwa/install-prompt.tsx](../../edutrack_fe/components/pwa/install-prompt.tsx) | 181 | PWAInstallPrompt |
| [edutrack_fe/components/pwa/service-worker-registration.tsx](../../edutrack_fe/components/pwa/service-worker-registration.tsx) | 28 | ServiceWorkerRegistration |
| [edutrack_fe/components/schedule/ai-schedule-chat-button.tsx](../../edutrack_fe/components/schedule/ai-schedule-chat-button.tsx) | 98 | AiScheduleChatButton |
| [edutrack_fe/components/schedule/ai-schedule-chat-position.ts](../../edutrack_fe/components/schedule/ai-schedule-chat-position.ts) | 2 | fabPosition |
| [edutrack_fe/components/schedule/ai-schedule-chat.module.css](../../edutrack_fe/components/schedule/ai-schedule-chat.module.css) | 611 |  |
| [edutrack_fe/components/schedule/ai-schedule-chat.tsx](../../edutrack_fe/components/schedule/ai-schedule-chat.tsx) | 556 | AiScheduleChat |
| [edutrack_fe/components/schedule/schedule-availability-picker.tsx](../../edutrack_fe/components/schedule/schedule-availability-picker.tsx) | 197 | maskTime, ScheduleAvailabilityPicker |
| [edutrack_fe/components/schedule/schedule-conflict-feedback.tsx](../../edutrack_fe/components/schedule/schedule-conflict-feedback.tsx) | 94 | useScheduleCheck, ScheduleConflictFeedback |
| [edutrack_fe/components/schedule/schedule-planning.module.css](../../edutrack_fe/components/schedule/schedule-planning.module.css) | 177 |  |
| [edutrack_fe/components/schedule/schedule-source-picker.tsx](../../edutrack_fe/components/schedule/schedule-source-picker.tsx) | 88 | ScheduleSourcePicker |
| [edutrack_fe/components/schedule/teacher-schedule-calendar.module.css](../../edutrack_fe/components/schedule/teacher-schedule-calendar.module.css) | 1190 |  |
| [edutrack_fe/components/schedule/teacher-schedule-calendar.tsx](../../edutrack_fe/components/schedule/teacher-schedule-calendar.tsx) | 394 | TeacherScheduleCalendar |
| [edutrack_fe/components/schedule/teacher-schedule-parts.tsx](../../edutrack_fe/components/schedule/teacher-schedule-parts.tsx) | 1131 | SummaryItem, ClassLegend, WeekCalendar, DayHeader, PeriodHeader, CalendarCell, ScheduleEventCard, ScheduleEventModal, InfoBlock, DateField, TimeField, CalendarSkeleton, EmptyScheduleState, getEventStyle, getEventIcon, getEventLabel, formatTimeRange, getLessonContent, buildTemporaryFormFromEvent, buildTemporaryPayload, getTemporaryScheduleIdFromEvent, getCalendarCellKey, compareEventsByStartTime, getTimeOrderValue, getSessionPeriod, getSessionPeriodIcon, getSkeletonDays, getDayLabel, formatDate, getCurrentWeekStartKey, getWeekStartKey, addDaysToDateKey, isToday, parseVietnamDateKey, getVietnamDayOfWeek, toVietnamDateKey, addDays, normalizeTimeInput, normalizeTimeOnBlur, getErrorMessage, SessionPeriodValue, SchedulePeriod, calendarPeriods, unknownPeriod, TemporaryScheduleForm, initialTemporaryForm |
| [edutrack_fe/components/students/student-directory-parts.tsx](../../edutrack_fe/components/students/student-directory-parts.tsx) | 472 | BulkStudentActionMenu, FilterSelect, ImportStudentsModal, ImportMetric, StudentDirectoryIdentity, buildStudentUpdatePayload, DeleteStudentModal |
| [edutrack_fe/components/students/student-directory.tsx](../../edutrack_fe/components/students/student-directory.tsx) | 1208 | StudentDirectory, CompactMobileSelect |
| [edutrack_fe/components/students/use-student-directory-data.ts](../../edutrack_fe/components/students/use-student-directory-data.ts) | 153 | useStudentDirectoryData |
| [edutrack_fe/components/ui/form-field.tsx](../../edutrack_fe/components/ui/form-field.tsx) | 81 | FormField |
| [edutrack_fe/components/ui/notice-provider.tsx](../../edutrack_fe/components/ui/notice-provider.tsx) | 163 | NoticeProvider, useNotice |
| [edutrack_fe/components/ui/primary-button.tsx](../../edutrack_fe/components/ui/primary-button.tsx) | 43 | PrimaryButton |
| [edutrack_fe/components/ui/select-picker.tsx](../../edutrack_fe/components/ui/select-picker.tsx) | 386 | SelectPicker, normalizeSearchText, getTriggerToneClass, getOptionToneClass, SelectPickerOption |
| [edutrack_fe/eslint.config.mjs](../../edutrack_fe/eslint.config.mjs) | 19 |  |
| [edutrack_fe/hooks/use-push.ts](../../edutrack_fe/hooks/use-push.ts) | 229 | usePushNotifications |
| [edutrack_fe/lib/api/auth.ts](../../edutrack_fe/lib/api/auth.ts) | 90 | authApi |
| [edutrack_fe/lib/api/client.ts](../../edutrack_fe/lib/api/client.ts) | 374 | withAuthSessionTimeout, apiRequest, apiBlobRequest, executeRequest, refreshSession, coordinateRefresh, refreshOrReuseStoredSession, getStoredReplacementSession, getRefreshedAccessToken, performRefreshSession, refreshAuthSession, createSessionExpiredError, createSessionChangedError, getFileNameFromContentDisposition, ApiBlobResponse |
| [edutrack_fe/lib/api/errors.ts](../../edutrack_fe/lib/api/errors.ts) | 209 | ApiError, getStatusMessage, containsChallenge, getUserErrorMessage, isJsonResponse, isChallengeResponse, isAuthenticationError, fetchApiResponse, readApiResponse, ensureApiResponse |
| [edutrack_fe/lib/api/invoice-images.ts](../../edutrack_fe/lib/api/invoice-images.ts) | 29 | invoiceImagesApi |
| [edutrack_fe/lib/api/invoice-template.ts](../../edutrack_fe/lib/api/invoice-template.ts) | 63 | invoiceTemplateApi |
| [edutrack_fe/lib/api/profile.ts](../../edutrack_fe/lib/api/profile.ts) | 196 | getToken, pushRequest, refreshForBinaryRequest, fetchPaymentQrBlob, profileApi |
| [edutrack_fe/lib/api/school.ts](../../edutrack_fe/lib/api/school.ts) | 778 | getToken, buildQuery, schoolApi |
| [edutrack_fe/lib/api/url.ts](../../edutrack_fe/lib/api/url.ts) | 15 | getApiBaseUrl, getApiRequestUrl |
| [edutrack_fe/lib/auth/access-token.ts](../../edutrack_fe/lib/auth/access-token.ts) | 55 | getAccessTokenPayload, getAccessTokenExpiresAt, getAccessTokenSubject, isAccessTokenExpired, shouldRefreshAccessToken |
| [edutrack_fe/lib/auth/token-storage.ts](../../edutrack_fe/lib/auth/token-storage.ts) | 181 | removeSession, AUTH_ACCESS_TOKEN_STORAGE_KEY, AUTH_USER_STORAGE_KEY, AUTH_SESSION_EXPIRED_EVENT, AUTH_SESSION_CHANGED_EVENT, PendingOtpState, tokenStorage |
| [edutrack_fe/lib/files/open-pdf-in-new-tab.ts](../../edutrack_fe/lib/files/open-pdf-in-new-tab.ts) | 105 | openPdfInNewTab, showPdfStatus |
| [edutrack_fe/lib/push/browser.ts](../../edutrack_fe/lib/push/browser.ts) | 56 | getPushDeviceType, supportsPush, pushSupportMessage, decodePublicKey, subscriptionMatchesKey, readyPushRegistration |
| [edutrack_fe/next.config.ts](../../edutrack_fe/next.config.ts) | 45 | normalizeApiUrl |
| [edutrack_fe/package.json](../../edutrack_fe/package.json) | 40 |  |
| [edutrack_fe/playwright.config.ts](../../edutrack_fe/playwright.config.ts) | 18 |  |
| [edutrack_fe/postcss.config.mjs](../../edutrack_fe/postcss.config.mjs) | 8 |  |
| [edutrack_fe/public/auth-visual.svg](../../edutrack_fe/public/auth-visual.svg) | 41 |  |
| [edutrack_fe/public/file.svg](../../edutrack_fe/public/file.svg) | 1 |  |
| [edutrack_fe/public/globe.svg](../../edutrack_fe/public/globe.svg) | 1 |  |
| [edutrack_fe/public/googlefc2a9f584421c3f0.html](../../edutrack_fe/public/googlefc2a9f584421c3f0.html) | 1 |  |
| [edutrack_fe/public/invoice-class.svg](../../edutrack_fe/public/invoice-class.svg) | 2 |  |
| [edutrack_fe/public/invoice-student.svg](../../edutrack_fe/public/invoice-student.svg) | 2 |  |
| [edutrack_fe/public/manifest.json](../../edutrack_fe/public/manifest.json) | 92 |  |
| [edutrack_fe/public/next.svg](../../edutrack_fe/public/next.svg) | 1 |  |
| [edutrack_fe/public/sw.js](../../edutrack_fe/public/sw.js) | 191 | notificationUrl |
| [edutrack_fe/public/vercel.svg](../../edutrack_fe/public/vercel.svg) | 1 |  |
| [edutrack_fe/public/window.svg](../../edutrack_fe/public/window.svg) | 1 |  |
| [edutrack_fe/tests/access-token.test.mjs](../../edutrack_fe/tests/access-token.test.mjs) | 100 | createToken |
| [edutrack_fe/tests/api-error-messages.spec.ts](../../edutrack_fe/tests/api-error-messages.spec.ts) | 104 | seedSession |
| [edutrack_fe/tests/api-errors.test.mjs](../../edutrack_fe/tests/api-errors.test.mjs) | 188 |  |
| [edutrack_fe/tests/attendance-reset.spec.ts](../../edutrack_fe/tests/attendance-reset.spec.ts) | 254 | setup |
| [edutrack_fe/tests/class-color-suggestions.test.mjs](../../edutrack_fe/tests/class-color-suggestions.test.mjs) | 74 | getHslLightness |
| [edutrack_fe/tests/dashboard-actions.spec.ts](../../edutrack_fe/tests/dashboard-actions.spec.ts) | 348 | setup |
| [edutrack_fe/tests/invoice-designer.spec.ts](../../edutrack_fe/tests/invoice-designer.spec.ts) | 1083 | renderReceiptReference, mockApi, saveTemplate, openDesigner |
| [edutrack_fe/tests/page-loading.spec.ts](../../edutrack_fe/tests/page-loading.spec.ts) | 137 | setup |
| [edutrack_fe/tests/push-notifications.spec.ts](../../edutrack_fe/tests/push-notifications.spec.ts) | 258 | setup |
| [edutrack_fe/tests/push-worker.test.mjs](../../edutrack_fe/tests/push-worker.test.mjs) | 111 | harness |
| [edutrack_fe/tests/receipt-pdf-viewer.spec.ts](../../edutrack_fe/tests/receipt-pdf-viewer.spec.ts) | 170 | makePdf, setup, openPdf |
| [edutrack_fe/tests/receipt-template-selection.spec.ts](../../edutrack_fe/tests/receipt-template-selection.spec.ts) | 261 | setup, chooseTemplate |
| [edutrack_fe/tests/schedule-history.spec.ts](../../edutrack_fe/tests/schedule-history.spec.ts) | 116 | setup |
| [edutrack_fe/tests/schedule-resume.spec.ts](../../edutrack_fe/tests/schedule-resume.spec.ts) | 130 | setup, editSlots, confirmEditedResume |
| [edutrack_fe/tests/session-persistence.spec.ts](../../edutrack_fe/tests/session-persistence.spec.ts) | 657 | seedSession, fulfillDashboard |
| [edutrack_fe/tests/session-routing.test.mjs](../../edutrack_fe/tests/session-routing.test.mjs) | 60 |  |
| [edutrack_fe/tests/temporary-schedule-content.spec.ts](../../edutrack_fe/tests/temporary-schedule-content.spec.ts) | 104 | setup, confirmCreation |
| [edutrack_fe/tests/tuition-price-delete.spec.ts](../../edutrack_fe/tests/tuition-price-delete.spec.ts) | 228 | setup, openHistory |
| [edutrack_fe/tsconfig.json](../../edutrack_fe/tsconfig.json) | 35 |  |
| [edutrack_fe/types/auth.ts](../../edutrack_fe/types/auth.ts) | 70 | RegisterPayload, LoginPayload, VerifyOtpPayload, ForgotPasswordPayload, ResetPasswordPayload, ResendOtpPayload, ResendPasswordResetOtpPayload, AuthResponse, RegisterResponse, ResendOtpResponse, ForgotPasswordResponse, ResetPasswordResponse, LogoutResponse |
| [edutrack_fe/types/invoice-template.ts](../../edutrack_fe/types/invoice-template.ts) | 45 | InvoiceTemplate, SaveInvoiceTemplate, TemplateSaveMode, InvoiceRegion, InvoiceRegionRegistry, InvoiceImage, InvoiceImagePage |
| [edutrack_fe/types/school.ts](../../edutrack_fe/types/school.ts) | 834 | Gender, StudentStatus, ClassStatus, EnrollmentStatus, ClassScheduleSlot, ScheduleOverrideAction, SuspendFixedSchedulePayload, ResumeFixedSchedulePayload, UpdateEnrollmentStatusPayload, LatestFixedSchedule, ClassScheduleOverview, ClassTemporarySchedule, StudentParent, Student, CreateStudentPayload, UpdateStudentPayload, DeleteStudentMode, StudentBulkDeleteResult, StudentSortField, StudentSortOrder, StudentListFilters, StudentImportResult, Classroom, ClassroomDetail, ClassPriceHistoryEntry, CreateClassPayload, UpdateClassPayload, SaveFixedSchedulePayload, CreateTemporarySchedulePayload, UpdateTemporarySchedulePayload, ClassSessionScheduleType, SaveClassSessionContentPayload, ClassSessionContent, TeacherScheduleEventType, TeacherScheduleClass, TeacherScheduleDay, TeacherScheduleEvent, TeacherWeekSchedule, DashboardTodayLesson, DashboardRevenueStats, DashboardMonthlyRevenue, DashboardRevenueChartData, DashboardPendingPayment, DashboardOverviewData, ScheduleConflict, ScheduleConflictResult, ScheduleAvailabilityPayload, ScheduleTimeSlot, ScheduleAvailability, EnrollmentResponse, EnrollmentBulkResponse, RemoveStudentsBulkResponse, AttendanceStatus, AttendanceRecord, AttendanceResponse, TakeAttendanceRecordPayload, TakeAttendancePayload, TakeAttendanceBatchPayload, FlatAttendanceRecord, AttendanceSheetResponse, Exam, ExamScore, ExamSheetResponse, CreateExamPayload, UpdateExamPayload, TakeExamScoreEntry, TakeExamScoresBatchPayload, PaymentStatus, ReceiptPdfStatus, ReceiptScope, ReceiptTeacherSnapshot, ReceiptClassSnapshot, ReceiptStudentSnapshot, ReceiptSessionSnapshot, ReceiptExamSnapshot, ReceiptDetail, ReceiptListItem, BillingOverviewStudent, BillingOverview, StudentBillingOverviewClass, StudentBillingOverview, BillingClassSummary, BillingCandidates, IssueReceiptPayload, ReceiptPreviewResponse, FileDownloadResponse, ReceiptDownloadResponse, ReceiptBulkDownloadPayload, UpdateReceiptPaymentPayload, AiChatMessage, AiScheduleSessionResponse, AiChatResponse, AiSessionListItem, AiSessionDetail |
| [edutrack_fe/types/user.ts](../../edutrack_fe/types/user.ts) | 77 | UserRole, PushDeviceType, PushDevice, PushStatus, PaymentBank, User, UpdateProfilePayload, PaymentQrUploadResponse, ChangePasswordPayload |

## API backend

Tất cả đường dẫn controller được thêm prefix /api tại src/main.ts. HTTP/path ghép từ string decorators trong source; handler signature và guard được giữ để tra cứu quyền/DTO.

| File:dòng | HTTP | Đường dẫn đầy đủ | Handler + tham số | Guard |
| --- | --- | --- | --- | --- |
| [edutrack_be/src/app.controller.ts](../src/app.controller.ts):8 | GET | /api | getHealth() |  |
| [edutrack_be/src/modules/ai/ai.controller.ts](../src/modules/ai/ai.controller.ts):13 | POST | /api/ai/schedule-suggest | createSession(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/ai/ai.controller.ts](../src/modules/ai/ai.controller.ts):18 | POST | /api/ai/schedule-suggest/chat | chat(@CurrentUser() user: JwtUser, @Body() dto: AiChatDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/ai/ai.controller.ts](../src/modules/ai/ai.controller.ts):23 | GET | /api/ai/schedule-suggest/sessions | listSessions(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/ai/ai.controller.ts](../src/modules/ai/ai.controller.ts):28 | GET | /api/ai/schedule-suggest/sessions/:sessionId | getSession(@CurrentUser() user: JwtUser, @Param('sessionId') sessionId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):32 | POST | /api/auth/register | register(@Body() registerDto: RegisterDto) |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):37 | POST | /api/auth/verify-otp | verifyOtp(@Body() verifyOtpDto: VerifyOtpDto, @Res({ passthrough: true }) response: Response): Promise<AuthResponse> |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):48 | POST | /api/auth/resend-otp | resendOtp(@Body() resendOtpDto: ResendOtpDto) |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):53 | POST | /api/auth/forgot-password | forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):58 | POST | /api/auth/reset-password | resetPassword(@Body() resetPasswordDto: ResetPasswordDto) |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):63 | POST | /api/auth/resend-password-reset-otp | resendPasswordResetOtp(@Body() resendPasswordResetOtpDto: ResendPasswordResetOtpDto) |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):70 | POST | /api/auth/login | login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) response: Response): Promise<AuthResponse> |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):81 | POST | /api/auth/refresh | refresh(@Req() request: Request, @Res({ passthrough: true }) response: Response): Promise<AuthResponse> |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):93 | POST | /api/auth/logout | logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) |  |
| [edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts):109 | GET | /api/auth/me | me(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):52 | GET | /api/classes | findAll(@CurrentUser() user: JwtUser, @Query() query: QueryClassesDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):57 | POST | /api/classes | create(@CurrentUser() user: JwtUser, @Body() dto: CreateClassDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):62 | POST | /api/classes/image | uploadClassImage(@UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):82 | GET | /api/classes/:classId | findDetail(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):87 | GET | /api/classes/:classId/price-history | findPriceHistory(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):95 | DELETE | /api/classes/:classId/price-history/:priceVersionId | deletePriceVersion(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('priceVersionId') priceVersionId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):108 | PATCH | /api/classes/:classId | updateClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: UpdateClassDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):117 | DELETE | /api/classes/:classId | archiveClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):125 | GET | /api/classes/:classId/schedules | getSchedules(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):133 | POST | /api/classes/:classId/schedules/fixed | saveFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: CreateFixedScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):142 | POST | /api/classes/:classId/schedules/fixed/suspend-preview | previewSuspendFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: SuspendFixedScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):155 | POST | /api/classes/:classId/schedules/fixed/suspend | suspendFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: SuspendFixedScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):164 | POST | /api/classes/:classId/schedules/fixed/resume | resumeFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: ResumeFixedScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):173 | POST | /api/classes/:classId/schedules/temporary | createTemporarySchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: CreateTemporaryScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):186 | PATCH | /api/classes/:classId/schedules/temporary/:scheduleId | updateTemporarySchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('scheduleId') scheduleId: string, @Body() dto: UpdateTemporaryScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):201 | DELETE | /api/classes/:classId/schedules/temporary/:scheduleId | revokeTemporarySchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('scheduleId') scheduleId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):214 | POST | /api/classes/:classId/schedules/session-content | saveSessionContent(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: SaveClassSessionContentDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):223 | POST | /api/classes/:classId/students | enrollExistingStudent(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: EnrollExistingStudentDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):236 | POST | /api/classes/:classId/students/bulk | enrollExistingStudents(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: EnrollExistingStudentsDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):249 | POST | /api/classes/:classId/students/new | createStudentAndEnroll(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: CreateStudentDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):262 | POST | /api/classes/:classId/students/bulk-remove | removeStudentsFromClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: RemoveExistingStudentsDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):275 | PATCH | /api/classes/:classId/students/:studentId/status | updateStudentEnrollmentStatus(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Body() dto: UpdateEnrollmentStatusDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):290 | DELETE | /api/classes/:classId/students/:studentId/hard | hardDeleteStudentFromClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):303 | DELETE | /api/classes/:classId/students/:studentId | removeStudentFromClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):316 | GET | /api/classes/:classId/attendance | getAttendance(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Query('date') date: string, @Query('startTime') startTime: string, @Query('endTime') endTime: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):333 | GET | /api/classes/:id/attendance-sheet | getAttendanceSheet(@CurrentUser() user: JwtUser, @Param('id') classId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):341 | POST | /api/classes/:id/attendance-batch | takeAttendanceBatch(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Body() dto: TakeAttendanceBatchDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):350 | GET | /api/classes/:classId/attendance-overview | getAttendanceOverview(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):358 | POST | /api/classes/:classId/attendance | takeAttendance(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: TakeAttendanceDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):369 | GET | /api/classes/:id/exam-sheet | getExamSheet(@CurrentUser() user: JwtUser, @Param('id') classId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):374 | POST | /api/classes/:id/exams | createExam(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Body() dto: CreateExamDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):383 | PATCH | /api/classes/:id/exams/:examId | updateExam(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Param('examId') examId: string, @Body() dto: UpdateExamDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):393 | DELETE | /api/classes/:id/exams/:examId | deleteExam(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Param('examId') examId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):402 | POST | /api/classes/:id/exams/file | uploadExamFile(@UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):417 | POST | /api/classes/:id/exam-scores | takeExamScoresBatch(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Body() dto: TakeExamScoresBatchDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts):426 | POST | /api/classes/:id/exam-scores/evidence | uploadExamEvidenceImage(@UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/dashboard/dashboard.controller.ts](../src/modules/dashboard/dashboard.controller.ts):13 | GET | /api/dashboard/overview | getOverview(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/dashboard/dashboard.controller.ts](../src/modules/dashboard/dashboard.controller.ts):18 | GET | /api/dashboard/revenue | getRevenue(@CurrentUser() user: JwtUser, @Query() query: QueryDashboardRevenueDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-images.controller.ts](../src/modules/invoice-template/invoice-images.controller.ts):28 | GET | /api/invoice-images | list(@CurrentUser() user: JwtUser, @Query() query: QueryInvoiceImagesDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-images.controller.ts](../src/modules/invoice-template/invoice-images.controller.ts):33 | POST | /api/invoice-images | upload(@CurrentUser() user: JwtUser, @UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-images.controller.ts](../src/modules/invoice-template/invoice-images.controller.ts):43 | DELETE | /api/invoice-images/:imageId | archive(@CurrentUser() user: JwtUser, @Param('imageId') imageId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):39 | GET | /api/invoice-templates/default | getDefaultTemplate(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):44 | GET | /api/invoice-templates/regions | regions() | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):55 | POST | /api/invoice-templates/preview | preview(@Body() dto: PreviewInvoiceTemplateDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):69 | GET | /api/invoice-templates | findAll(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):74 | POST | /api/invoice-templates | create(@CurrentUser() user: JwtUser, @Body() dto: CreateInvoiceTemplateDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):79 | POST | /api/invoice-templates/reset-default | resetDefaultTemplate(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):84 | GET | /api/invoice-templates/:id | findOne(@CurrentUser() user: JwtUser, @Param('id') id: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):89 | PATCH | /api/invoice-templates/:id | update(@CurrentUser() user: JwtUser, @Param('id') id: string, @Body() dto: UpdateInvoiceTemplateDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):98 | DELETE | /api/invoice-templates/:id | remove(@CurrentUser() user: JwtUser, @Param('id') id: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts):103 | POST | /api/invoice-templates/:id/duplicate | duplicate(@CurrentUser() user: JwtUser, @Param('id') id: string, @Body() dto: DuplicateInvoiceTemplateDto = {}) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/push/push.controller.ts](../src/modules/push/push.controller.ts):31 | GET | /api/users/me/push-subscription/status | getStatus(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/push/push.controller.ts](../src/modules/push/push.controller.ts):36 | POST | /api/users/me/push-subscription | subscribe(@CurrentUser() user: JwtUser, @Body() dto: PushSubscriptionDto, @Req() request: Request) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/push/push.controller.ts](../src/modules/push/push.controller.ts):56 | POST | /api/users/me/push-subscription/test | test(@CurrentUser() user: JwtUser, @Body() dto: PushEndpointDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/push/push.controller.ts](../src/modules/push/push.controller.ts):61 | DELETE | /api/users/me/push-subscription | unsubscribe(@CurrentUser() user: JwtUser, @Body() dto: PushEndpointDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):43 | GET | /api/classes/:classId/billing/overview | getClassBillingOverview(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Query() query: QueryBillingDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):56 | GET | /api/classes/:classId/students/:studentId/billing-candidates | getBillingCandidates(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Query() query: QueryBillingDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):71 | GET | /api/students/:studentId/billing/overview | getStudentBillingOverview(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Query() query: QueryBillingDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):84 | GET | /api/students/:studentId/billing-candidates | getStudentBillingCandidates(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Query() query: QueryBillingDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):97 | POST | /api/classes/:classId/students/:studentId/receipts/preview | previewReceipt(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):112 | POST | /api/students/:studentId/receipts/preview | previewStudentReceipt(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):125 | POST | /api/classes/:classId/students/:studentId/receipts | issueReceipt(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):140 | POST | /api/students/:studentId/receipts | issueStudentReceipt(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):153 | GET | /api/receipts | listReceipts(@CurrentUser() user: JwtUser, @Query() query: QueryReceiptsDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):158 | POST | /api/receipts/download-bulk | downloadReceipts(@CurrentUser() user: JwtUser, @Body() dto: DownloadReceiptsDto, @Res({ passthrough: true }) response: Response) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):184 | GET | /api/receipts/:receiptId | findReceipt(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):193 | GET | /api/receipts/:receiptId/download | downloadReceipt(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string, @Res({ passthrough: true }) response: Response) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):219 | POST | /api/receipts/:receiptId/render-pdf | retryRenderPdf(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):227 | POST | /api/receipts/:receiptId/payment-proof | uploadPaymentProof(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string, @UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):253 | PATCH | /api/receipts/:receiptId/payment | updatePayment(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string, @Body() dto: UpdateReceiptPaymentDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts):262 | DELETE | /api/receipts/:receiptId | cancelReceipt(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts):24 | GET | /api/schedules/reminders/status | getReminderStatus() | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts):29 | POST | /api/schedules/conflicts/check-fixed | checkFixed(@CurrentUser() user: JwtUser, @Body() dto: CheckFixedScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts):34 | POST | /api/schedules/conflicts/check-temporary | checkTemporary(@CurrentUser() user: JwtUser, @Body() dto: CheckTemporaryScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts):47 | POST | /api/schedules/availability | availability(@CurrentUser() user: JwtUser, @Body() dto: ScheduleAvailabilityDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts):55 | GET | /api/schedules/source-slots | sourceSlots(@CurrentUser() user: JwtUser, @Query('classId') classId: string, @Query('date') date: string, @Query('ignoreOverrideId') ignoreId?: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts):65 | GET | /api/schedules/week | getTeacherWeekSchedule(@CurrentUser() user: JwtUser, @Query() query: QueryTeacherWeekScheduleDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):42 | GET | /api/students | findAll(@CurrentUser() user: JwtUser, @Query() query: QueryStudentsDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):47 | GET | /api/students/import-template | downloadImportTemplate(@Res({ passthrough: true }) response: Response): StreamableFile | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):68 | POST | /api/students | create(@CurrentUser() user: JwtUser, @Body() dto: CreateStudentDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):75 | POST | /api/students/import | importStudents(@CurrentUser() user: JwtUser, @UploadedFile() file?: StudentImportFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):94 | POST | /api/students/bulk-delete | deleteMany(@CurrentUser() user: JwtUser, @Body() dto: BulkDeleteStudentsDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):103 | PATCH | /api/students/:studentId | update(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Body() dto: UpdateStudentDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):118 | DELETE | /api/students/:studentId | delete(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Query() query: DeleteStudentDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts):127 | POST | /api/students/avatar | uploadAvatar(@UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):45 | GET | /api/users/me | getProfile(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):50 | GET | /api/users/banks | getBanks() | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):55 | POST | /api/users/bank-account/lookup | lookupBankAccount(@Body() dto: LookupBankAccountDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):60 | PATCH | /api/users/me | updateProfile(@CurrentUser() user: JwtUser, @Body() dto: UpdateProfileDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):65 | PATCH | /api/users/me/password | changePassword(@CurrentUser() user: JwtUser, @Body() dto: ChangePasswordDto) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):70 | POST | /api/users/me/avatar | uploadTeacherAvatar(@UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):89 | POST | /api/users/me/payment-qr | uploadPaymentQr(@CurrentUser() user: JwtUser, @UploadedFile() file?: UploadImageFile, @Body('qrContent') qrContent?: string, @Body('allowUnrecognized') allowUnrecognized?: string) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):130 | GET | /api/users/me/payment-qr | getPaymentQr(@CurrentUser() user: JwtUser, @Res() response: Response) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):140 | DELETE | /api/users/me/payment-qr | removePaymentQr(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):145 | POST | /api/users/me/media | uploadMedia(@CurrentUser() user: JwtUser, @UploadedFile() file?: UploadImageFile) | @UseGuards(JwtAuthGuard) |
| [edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts):163 | GET | /api/users/me/media | getMediaHistory(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) |

## Symbol, schema, DTO và test theo file

### edutrack_be/scripts/project-index.cjs

[edutrack_be/scripts/project-index.cjs](../scripts/project-index.cjs) — 141 dòng.

Functions: `decoratorArgument(value)` (dòng 21); `visitFiles(root)` (dòng 25); `decorators(node, sf)` (dòng 34); `readRecord(full)` (dòng 37).

### edutrack_be/src/app.controller.spec.ts

[edutrack_be/src/app.controller.spec.ts](../src/app.controller.spec.ts) — 27 dòng.

Dependencies: `@nestjs/testing`, `./app.controller`, `./app.service`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 5: AppController
- Dòng 17: root
- Dòng 18: should return API health metadata

### edutrack_be/src/app.controller.ts

[edutrack_be/src/app.controller.ts](../src/app.controller.ts) — 13 dòng.

Dependencies: `@nestjs/common`, `./app.service`.

**AppController** (dòng 4) @Controller()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getHealth | 8 | public getHealth() | @Get() |

Exports: `AppController` (4).

### edutrack_be/src/app.module.ts

[edutrack_be/src/app.module.ts](../src/app.module.ts) — 51 dòng.

Dependencies: `@nestjs/common`, `@nestjs/event-emitter`, `@nestjs/config`, `./app.controller`, `./app.service`, `./config/configuration`, `./database/database.module`, `./modules/ai/ai.module`, `./modules/auth/auth.module`, `./modules/classes/classes.module`, `./modules/dashboard/dashboard.module`, `./modules/invoice-template/invoice-template.module`, `./modules/mail/mail.module`, `./modules/receipts/receipts.module`, `./modules/schedules/schedules.module`, `./modules/school-management/school-management.module`, `./modules/students/students.module`, `./modules/users/users.module`, `./modules/backup/backup.module`, `./modules/push/push.module`, `@nestjs/schedule`.

**AppModule** (dòng 24) @Module({ imports: [ ConfigModule.forRoot({ isGlobal: true, load: [configuration], }), EventEmitterModule.forRoot(), ScheduleModule.forRoot(), DatabaseModule, UsersModule, MailModule, AuthModule, SchoolManagementModule, StudentsModule, ClassesModule, SchedulesModule, ReceiptsModule, InvoiceTemplateModule, DashboardModule, AiModule, PushModule, BackupModule, ], controllers: [AppController], providers: [AppService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `AppModule` (24).

### edutrack_be/src/app.service.ts

[edutrack_be/src/app.service.ts](../src/app.service.ts) — 13 dòng.

Dependencies: `@nestjs/common`.

**AppService** (dòng 3) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getHealth | 5 | public getHealth() |  |

Exports: `AppService` (3).

### edutrack_be/src/common/decorators/current-user.decorator.ts

[edutrack_be/src/common/decorators/current-user.decorator.ts](../src/common/decorators/current-user.decorator.ts) — 11 dòng.

Dependencies: `@nestjs/common`, `../types/authenticated-request.type`.

Exports: `CurrentUser` (4).

### edutrack_be/src/common/types/authenticated-request.type.ts

[edutrack_be/src/common/types/authenticated-request.type.ts](../src/common/types/authenticated-request.type.ts) — 13 dòng.

Dependencies: `express`, `../../modules/users/schemas/user.schema`.

Exports: `JwtUser` (4), `AuthenticatedRequest` (10).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 4
export type JwtUser = {
  userId: string;
  email: string;
  role: UserRole;
};
// line 10
export type AuthenticatedRequest = Request & {
  user: JwtUser;
};
```

### edutrack_be/src/common/utils/search-normalizer.ts

[edutrack_be/src/common/utils/search-normalizer.ts](../src/common/utils/search-normalizer.ts) — 14 dòng.

Functions: `normalizeSearchText(value: string)` (dòng 1); `escapeRegex(value: string)` (dòng 11).

Exports: `normalizeSearchText` (1), `escapeRegex` (11).

### edutrack_be/src/common/utils/vietnam-time.ts

[edutrack_be/src/common/utils/vietnam-time.ts](../src/common/utils/vietnam-time.ts) — 70 dòng.

Functions: `convertVietnamWeeklyTimeToUtc(dayOfWeek: number, time: string): WeeklyTimePoint` (dòng 10); `convertUtcWeeklyTimeToVietnam(dayOfWeek: number, time: string): WeeklyTimePoint` (dòng 17); `convertVietnamTimeToUtc(time: string)` (dòng 24); `convertUtcTimeToVietnam(time: string)` (dòng 28); `shiftWeeklyTime(dayOfWeek: number, time: string, offsetMinutes: number): WeeklyTimePoint` (dòng 32); `shiftTime(time: string, offsetMinutes: number)` (dòng 50); `parseTimeToMinutes(time: string)` (dòng 58); `formatMinutesToTime(minutes: number)` (dòng 64).

Exports: `WeeklyTimePoint` (5), `convertVietnamWeeklyTimeToUtc` (10), `convertUtcWeeklyTimeToVietnam` (17), `convertVietnamTimeToUtc` (24), `convertUtcTimeToVietnam` (28).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 5
export type WeeklyTimePoint = {
  dayOfWeek: number;
  time: string;
};
```

### edutrack_be/src/config/configuration.spec.ts

[edutrack_be/src/config/configuration.spec.ts](../src/config/configuration.spec.ts) — 84 dòng.

Dependencies: `./configuration`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 10: refresh cookie configuration
- Dòng 27: uses secure SameSite=None cookies by default in production
- Dòng 38: uses localhost-compatible cookie defaults in development
- Dòng 50: uses secure cookies for an HTTPS frontend without NODE_ENV
- Dòng 62: accepts explicit cookie policy overrides
- Dòng 73: falls back safely when cookie settings are invalid

### edutrack_be/src/database/database.module.ts

[edutrack_be/src/database/database.module.ts](../src/database/database.module.ts) — 22 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/mongoose`.

**DatabaseModule** (dòng 5) @Module({ imports: [ MongooseModule.forRootAsync({ inject: [ConfigService], useFactory: (configService: ConfigService) => { const uri = configService.get<string>('database.uri'); if (!uri) { throw new Error('MONGO_URI is required to start EduTrack API'); } return { uri }; }, }), ], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `DatabaseModule` (5).

### edutrack_be/src/main.ts

[edutrack_be/src/main.ts](../src/main.ts) — 40 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/core`, `dns`, `./app.module`.

Functions: `bootstrap()` (dòng 7).

### edutrack_be/src/modules/ai/ai-schedule.service.ts

[edutrack_be/src/modules/ai/ai-schedule.service.ts](../src/modules/ai/ai-schedule.service.ts) — 472 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/mongoose`, `mongoose`, `@google/genai`, `../school-management/enums`, `../school-management/schemas/class.schema`, `../school-management/schemas/schedule-version.schema`, `../school-management/schemas/schedule-override.schema`, `./schemas/ai-session.schema`, `../../common/utils/vietnam-time`.

**AiScheduleService** (dòng 60) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 62 |  |  |
| genai | 63 | GoogleGenAI |  |
| createSession | 87 | public createSession(teacherId: string) |  |
| chat | 117 | public chat(teacherId: string, sessionId: string, userMessage: string) |  |
| getSession | 184 | public getSession(teacherId: string, sessionId: string) |  |
| listSessions | 212 | public listSessions(teacherId: string) |  |
| pruneOldSessions | 234 | private pruneOldSessions(teacherId: Types.ObjectId) |  |
| buildScheduleContext | 251 | private buildScheduleContext(teacherId: Types.ObjectId): Promise<string> |  |
| extractTimeSlots | 416 | private extractTimeSlots(entries: string[]): Array<{ start: string; end: string }> |  |
| computeFreeSlots | 433 | private computeFreeSlots(busySlots: Array<{ start: string; end: string }>): Array<{ start: string; end: string }> |  |
| formatDate | 459 | private formatDate(date: Date): string |  |
| buildGreeting | 468 | private buildGreeting(): string |  |

Exports: `AiScheduleService` (60).

### edutrack_be/src/modules/ai/ai.controller.ts

[edutrack_be/src/modules/ai/ai.controller.ts](../src/modules/ai/ai.controller.ts) — 36 dòng.

Dependencies: `@nestjs/common`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `./ai-schedule.service`, `./dto/ai-chat.dto`.

**AiController** (dòng 8) @Controller('ai') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| createSession | 13 | public createSession(@CurrentUser() user: JwtUser) | @Post('schedule-suggest') |
| chat | 18 | public chat(@CurrentUser() user: JwtUser, @Body() dto: AiChatDto) | @Post('schedule-suggest/chat') |
| listSessions | 23 | public listSessions(@CurrentUser() user: JwtUser) | @Get('schedule-suggest/sessions') |
| getSession | 28 | public getSession(@CurrentUser() user: JwtUser, @Param('sessionId') sessionId: string) | @Get('schedule-suggest/sessions/:sessionId') |

Exports: `AiController` (8).

### edutrack_be/src/modules/ai/ai.module.ts

[edutrack_be/src/modules/ai/ai.module.ts](../src/modules/ai/ai.module.ts) — 19 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `../school-management/school-management.module`, `./ai.controller`, `./ai-schedule.service`, `./schemas/ai-session.schema`.

**AiModule** (dòng 8) @Module({ imports: [ MongooseModule.forFeature([ { name: AiSession.name, schema: AiSessionSchema }, ]), SchoolManagementModule, ], controllers: [AiController], providers: [AiScheduleService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `AiModule` (8).

### edutrack_be/src/modules/ai/dto/ai-chat.dto.ts

[edutrack_be/src/modules/ai/dto/ai-chat.dto.ts](../src/modules/ai/dto/ai-chat.dto.ts) — 13 dòng.

Dependencies: `class-validator`.

**AiChatDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| sessionId | 4 | string | @IsString() @IsNotEmpty({ message: 'Vui lòng cung cấp sessionId.' }) |
| message | 8 | string | @IsString() @IsNotEmpty({ message: 'Vui lòng nhập nội dung tin nhắn.' }) @MaxLength(2000, { message: 'Tin nhắn không được quá 2000 ký tự.' }) |

Exports: `AiChatDto` (3).

### edutrack_be/src/modules/ai/schemas/ai-session.schema.ts

[edutrack_be/src/modules/ai/schemas/ai-session.schema.ts](../src/modules/ai/schemas/ai-session.schema.ts) — 51 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`.

**AiChatMessage** (dòng 5) @Schema({ _id: false, versionKey: false })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| role | 7 | 'user' \| 'ai' | @Prop({ required: true, enum: ['user', 'ai'] }) |
| text | 10 | string | @Prop({ required: true }) |
| timestamp | 13 | Date | @Prop({ type: Date, default: () => new Date() }) |

**AiSession** (dòng 19) @Schema({ collection: 'ai_sessions', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 25 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| scheduleContext | 33 | string | @Prop({ required: true }) |
| messages | 36 | AiChatMessage[] | @Prop({ type: [AiChatMessageSchema], default: [] }) |
| lastActivityAt | 39 | Date | @Prop({ type: Date, default: () => new Date() }) |
| createdAt | 42 | Date |  |
| updatedAt | 43 | Date |  |

Exports: `AiChatMessage` (5), `AiChatMessageSchema` (17), `AiSession` (19), `AiSessionDocument` (46), `AiSessionSchema` (47).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 46
export type AiSessionDocument = HydratedDocument<AiSession>;
```

Indexes:

- Dòng 49: `AiSessionSchema.index({ teacherId: 1, createdAt: -1 })`
- Dòng 50: `AiSessionSchema.index({ lastActivityAt: 1 })`

### edutrack_be/src/modules/auth/auth.controller.spec.ts

[edutrack_be/src/modules/auth/auth.controller.spec.ts](../src/modules/auth/auth.controller.spec.ts) — 186 dòng.

Dependencies: `express`, `../users/schemas/user.schema`, `./auth.controller`, `./types/auth-response.type`.

Functions: `createSession(): AuthSession` (dòng 12); `createController(nodeEnv: 'development' \| 'production' \| undefined, frontendUrl = '')` (dòng 28); `createResponse()` (dòng 57).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 71: AuthController refresh cookie
- Dòng 72: sets a persistent, host-only cross-site cookie in production
- Dòng 97: reads the persistent cookie and replaces it after refresh rotation
- Dòng 122: clears the same cookie path and attributes during logout
- Dòng 143: uses a localhost-compatible cookie during development
- Dòng 163: infers secure cookies from an HTTPS frontend without NODE_ENV

### edutrack_be/src/modules/auth/auth.controller.ts

[edutrack_be/src/modules/auth/auth.controller.ts](../src/modules/auth/auth.controller.ts) — 178 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `express`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `./auth.service`, `./dto/forgot-password.dto`, `./dto/login.dto`, `./dto/register.dto`, `./dto/resend-password-reset-otp.dto`, `./dto/resend-otp.dto`, `./dto/reset-password.dto`, `./dto/verify-otp.dto`, `./guards/jwt-auth.guard`, `./types/auth-response.type`.

**AuthController** (dòng 25) @Controller('auth')

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| register | 32 | public register(@Body() registerDto: RegisterDto) | @Post('register') |
| verifyOtp | 37 | public verifyOtp(@Body() verifyOtpDto: VerifyOtpDto, @Res({ passthrough: true }) response: Response): Promise<AuthResponse> | @Post('verify-otp') |
| resendOtp | 48 | public resendOtp(@Body() resendOtpDto: ResendOtpDto) | @Post('resend-otp') |
| forgotPassword | 53 | public forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) | @Post('forgot-password') |
| resetPassword | 58 | public resetPassword(@Body() resetPasswordDto: ResetPasswordDto) | @Post('reset-password') |
| resendPasswordResetOtp | 63 | public resendPasswordResetOtp(@Body() resendPasswordResetOtpDto: ResendPasswordResetOtpDto) | @Post('resend-password-reset-otp') |
| login | 70 | public login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) response: Response): Promise<AuthResponse> | @Post('login') |
| refresh | 81 | public refresh(@Req() request: Request, @Res({ passthrough: true }) response: Response): Promise<AuthResponse> | @Post('refresh') |
| logout | 93 | public logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) | @Post('logout') |
| me | 109 | public me(@CurrentUser() user: JwtUser) | @UseGuards(JwtAuthGuard) @Get('me') |
| setRefreshTokenCookie | 115 | private setRefreshTokenCookie(response: Response, session: AuthSession) |  |
| toAuthResponse | 123 | private toAuthResponse(session: AuthSession): AuthResponse |  |
| getRefreshTokenFromRequest | 130 | private getRefreshTokenFromRequest(request: Request) |  |
| getRefreshTokenCookieName | 148 | private getRefreshTokenCookieName() |  |
| getRefreshTokenCookieOptions | 155 | private getRefreshTokenCookieOptions(expires?: Date): CookieOptions |  |

Exports: `AuthController` (25).

### edutrack_be/src/modules/auth/auth.module.ts

[edutrack_be/src/modules/auth/auth.module.ts](../src/modules/auth/auth.module.ts) — 33 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/jwt`, `@nestjs/jwt`, `@nestjs/passport`, `../users/users.module`, `./auth.controller`, `./auth.service`, `./strategies/jwt.strategy`.

**AuthModule** (dòng 11) @Module({ imports: [ UsersModule, PassportModule, JwtModule.registerAsync({ inject: [ConfigService], useFactory: (configService: ConfigService): JwtModuleOptions => { const expiresIn = configService.get<string>('jwt.expiresIn') ?? '1d'; return { secret: configService.get<string>('jwt.secret') ?? 'change-me-in-env', signOptions: { expiresIn, } as JwtModuleOptions['signOptions'], }; }, }), ], controllers: [AuthController], providers: [AuthService, JwtStrategy], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `AuthModule` (11).

### edutrack_be/src/modules/auth/auth.service.ts

[edutrack_be/src/modules/auth/auth.service.ts](../src/modules/auth/auth.service.ts) — 771 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/jwt`, `bcrypt`, `@nestjs/event-emitter`, `../users/schemas/user.schema`, `../users/users.service`, `./dto/forgot-password.dto`, `./dto/login.dto`, `./dto/register.dto`, `./dto/resend-password-reset-otp.dto`, `./dto/resend-otp.dto`, `./dto/reset-password.dto`, `./dto/verify-otp.dto`, `./types/auth-response.type`, `./types/jwt-payload.type`.

**AuthService** (dòng 26) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| register | 35 | public register(registerDto: RegisterDto) |  |
| verifyOtp | 89 | public verifyOtp(verifyOtpDto: VerifyOtpDto): Promise<AuthSession> |  |
| resendOtp | 126 | public resendOtp(resendOtpDto: ResendOtpDto) |  |
| forgotPassword | 175 | public forgotPassword(forgotPasswordDto: ForgotPasswordDto) |  |
| resetPassword | 216 | public resetPassword(resetPasswordDto: ResetPasswordDto) |  |
| resendPasswordResetOtp | 254 | public resendPasswordResetOtp(resendPasswordResetOtpDto: ResendPasswordResetOtpDto) |  |
| login | 293 | public login(loginDto: LoginDto): Promise<AuthSession> |  |
| refresh | 327 | public refresh(refreshToken: string): Promise<AuthSession> |  |
| logout | 360 | public logout(refreshToken?: string) |  |
| me | 377 | public me(userId: string) |  |
| ensurePendingOtp | 387 | private ensurePendingOtp(user: UserDocument) |  |
| createAuthSession | 417 | private createAuthSession(user: UserDocument): Promise<AuthSession> |  |
| signAccessToken | 436 | private signAccessToken(user: UserDocument) |  |
| signRefreshToken | 450 | private signRefreshToken(user: UserDocument) |  |
| verifyRefreshToken | 464 | private verifyRefreshToken(refreshToken: string) |  |
| tryVerifyRefreshToken | 485 | private tryVerifyRefreshToken(refreshToken?: string) |  |
| createOtpBundle | 505 | private createOtpBundle(email: string) |  |
| createPasswordResetOtpBundle | 531 | private createPasswordResetOtpBundle(email: string) |  |
| assertUnverifiedAccountIsActive | 550 | private assertUnverifiedAccountIsActive(user: UserDocument) |  |
| isUnverifiedAccountExpired | 562 | private isUnverifiedAccountExpired(user: UserDocument) |  |
| getLegacyEmailVerificationExpiresAt | 574 | private getLegacyEmailVerificationExpiresAt(user: UserDocument) |  |
| assertOtpIsUsable | 587 | private assertOtpIsUsable(user: UserDocument) |  |
| assertPasswordResetOtpIsUsable | 606 | private assertPasswordResetOtpIsUsable(user: UserDocument) |  |
| assertPasswordResetOtpCanBeSent | 630 | private assertPasswordResetOtpCanBeSent(user: UserDocument) |  |
| clearPasswordResetState | 652 | private clearPasswordResetState(user: UserDocument) |  |
| clearRefreshTokenState | 660 | private clearRefreshTokenState(user: UserDocument) |  |
| getOtpCompareValue | 665 | private getOtpCompareValue(email: string, otp: string) |  |
| getPasswordResetOtpCompareValue | 669 | private getPasswordResetOtpCompareValue(email: string, otp: string) |  |
| generateOtp | 673 | private generateOtp() |  |
| getPasswordSaltRounds | 677 | private getPasswordSaltRounds() |  |
| getOtpSaltRounds | 681 | private getOtpSaltRounds() |  |
| getOtpExpiresMinutes | 685 | private getOtpExpiresMinutes() |  |
| getOtpResendCooldownSeconds | 689 | private getOtpResendCooldownSeconds() |  |
| getUnverifiedAccountTtlMinutes | 693 | private getUnverifiedAccountTtlMinutes() |  |
| getRefreshTokenSaltRounds | 699 | private getRefreshTokenSaltRounds() |  |
| getDefaultRefreshTokenExpiresMs | 705 | private getDefaultRefreshTokenExpiresMs() |  |
| getAccessTokenSecret | 712 | private getAccessTokenSecret() |  |
| getRefreshTokenSecret | 716 | private getRefreshTokenSecret() |  |
| getAccessTokenExpiresIn | 723 | private getAccessTokenExpiresIn() |  |
| getRefreshTokenExpiresIn | 728 | private getRefreshTokenExpiresIn() |  |
| getRefreshTokenExpiresAt | 733 | private getRefreshTokenExpiresAt() |  |
| parseDurationToMs | 746 | private parseDurationToMs(value: string \| number, fallbackMs: number) |  |

Exports: `AuthService` (26).

### edutrack_be/src/modules/auth/dto/forgot-password.dto.ts

[edutrack_be/src/modules/auth/dto/forgot-password.dto.ts](../src/modules/auth/dto/forgot-password.dto.ts) — 12 dòng.

Dependencies: `class-validator`.

**ForgotPasswordDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| email | 4 | string | @IsEmail() |
| newPassword | 7 | string | @IsString() @MinLength(8) @MaxLength(72) |

Exports: `ForgotPasswordDto` (3).

### edutrack_be/src/modules/auth/dto/login.dto.ts

[edutrack_be/src/modules/auth/dto/login.dto.ts](../src/modules/auth/dto/login.dto.ts) — 11 dòng.

Dependencies: `class-validator`.

**LoginDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| email | 4 | string | @IsEmail() |
| password | 7 | string | @IsString() @MinLength(8) |

Exports: `LoginDto` (3).

### edutrack_be/src/modules/auth/dto/register.dto.ts

[edutrack_be/src/modules/auth/dto/register.dto.ts](../src/modules/auth/dto/register.dto.ts) — 17 dòng.

Dependencies: `class-validator`.

**RegisterDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| fullName | 4 | string | @IsString() @MinLength(2) @MaxLength(100) |
| email | 9 | string | @IsEmail() |
| password | 12 | string | @IsString() @MinLength(8) @MaxLength(72) |

Exports: `RegisterDto` (3).

### edutrack_be/src/modules/auth/dto/resend-otp.dto.ts

[edutrack_be/src/modules/auth/dto/resend-otp.dto.ts](../src/modules/auth/dto/resend-otp.dto.ts) — 7 dòng.

Dependencies: `class-validator`.

**ResendOtpDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| email | 4 | string | @IsEmail() |

Exports: `ResendOtpDto` (3).

### edutrack_be/src/modules/auth/dto/resend-password-reset-otp.dto.ts

[edutrack_be/src/modules/auth/dto/resend-password-reset-otp.dto.ts](../src/modules/auth/dto/resend-password-reset-otp.dto.ts) — 7 dòng.

Dependencies: `class-validator`.

**ResendPasswordResetOtpDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| email | 4 | string | @IsEmail() |

Exports: `ResendPasswordResetOtpDto` (3).

### edutrack_be/src/modules/auth/dto/reset-password.dto.ts

[edutrack_be/src/modules/auth/dto/reset-password.dto.ts](../src/modules/auth/dto/reset-password.dto.ts) — 12 dòng.

Dependencies: `class-validator`.

**ResetPasswordDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| email | 4 | string | @IsEmail() |
| otp | 7 | string | @Matches(/^\d{6}$/, { message: 'otp must be a 6 digit code', }) |

Exports: `ResetPasswordDto` (3).

### edutrack_be/src/modules/auth/dto/verify-otp.dto.ts

[edutrack_be/src/modules/auth/dto/verify-otp.dto.ts](../src/modules/auth/dto/verify-otp.dto.ts) — 12 dòng.

Dependencies: `class-validator`.

**VerifyOtpDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| email | 4 | string | @IsEmail() |
| otp | 7 | string | @Matches(/^\d{6}$/, { message: 'otp must be a 6 digit code', }) |

Exports: `VerifyOtpDto` (3).

### edutrack_be/src/modules/auth/guards/jwt-auth.guard.ts

[edutrack_be/src/modules/auth/guards/jwt-auth.guard.ts](../src/modules/auth/guards/jwt-auth.guard.ts) — 6 dòng.

Dependencies: `@nestjs/common`, `@nestjs/passport`.

**JwtAuthGuard** (dòng 4) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `JwtAuthGuard` (4).

### edutrack_be/src/modules/auth/strategies/jwt.strategy.ts

[edutrack_be/src/modules/auth/strategies/jwt.strategy.ts](../src/modules/auth/strategies/jwt.strategy.ts) — 31 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/passport`, `passport-jwt`, `../../../common/types/authenticated-request.type`, `../types/jwt-payload.type`.

**JwtStrategy** (dòng 8) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| validate | 19 | public validate(payload: JwtPayload): JwtUser |  |

Exports: `JwtStrategy` (8).

### edutrack_be/src/modules/auth/types/auth-response.type.ts

[edutrack_be/src/modules/auth/types/auth-response.type.ts](../src/modules/auth/types/auth-response.type.ts) — 12 dòng.

Dependencies: `../../users/types/safe-user.type`.

Exports: `AuthResponse` (3), `AuthSession` (8).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
export type AuthResponse = {
  accessToken: string;
  user: SafeUser;
};
// line 8
export type AuthSession = AuthResponse & {
  refreshToken: string;
  refreshTokenExpiresAt: Date;
};
```

### edutrack_be/src/modules/auth/types/jwt-payload.type.ts

[edutrack_be/src/modules/auth/types/jwt-payload.type.ts](../src/modules/auth/types/jwt-payload.type.ts) — 11 dòng.

Dependencies: `../../users/schemas/user.schema`.

Exports: `JwtTokenType` (3), `JwtPayload` (5).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
export type JwtTokenType = 'access' | 'refresh';
// line 5
export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
  tokenType: JwtTokenType;
};
```

### edutrack_be/src/modules/backup/backup-check.cli.ts

[edutrack_be/src/modules/backup/backup-check.cli.ts](../src/modules/backup/backup-check.cli.ts) — 60 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/core`, `../../config/configuration`, `./google-drive.service`.

**BackupCheckModule** (dòng 7) @Module({ imports: [ConfigModule.forRoot({ isGlobal: true, load: [configuration] })], providers: [GoogleDriveService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Functions: `main()` (dòng 14).

### edutrack_be/src/modules/backup/backup-oauth.cli.ts

[edutrack_be/src/modules/backup/backup-oauth.cli.ts](../src/modules/backup/backup-oauth.cli.ts) — 226 dòng.

Dependencies: `node:crypto`, `node:http`, `node:fs`, `node:path`, `googleapis`, `google-auth-library`, `@nestjs/config`, `@nestjs/common`, `@nestjs/core`, `./backup-oauth`.

**OAuthConfigModule** (dòng 23) @Module({ imports: [ConfigModule.forRoot({ isGlobal: true })] })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Functions: `main()` (dòng 26).

### edutrack_be/src/modules/backup/backup-oauth.spec.ts

[edutrack_be/src/modules/backup/backup-oauth.spec.ts](../src/modules/backup/backup-oauth.spec.ts) — 133 dòng.

Dependencies: `dotenv`, `./backup-oauth`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 8: personal Drive OAuth connection helpers
- Dòng 14: accepts Desktop app credentials and rejects service account or web client JSON
- Dòng 37: does not echo malformed credential contents in errors
- Dòng 45: accepts a callback with the expected state and exactly one authorization code
- Dòng 54: rejects invalid or ambiguous OAuth callback %s
- Dòng 67: recognizes cancellation only for the expected state
- Dòng 83: ignores requests outside the callback route
- Dòng 95: preserves other settings and comments, replaces duplicate OAuth keys and keeps CRLF
- Dòng 109: round-trips valid token symbols instead of treating them as env comments
- Dòng 118: rejects values that could corrupt environment settings

### edutrack_be/src/modules/backup/backup-oauth.ts

[edutrack_be/src/modules/backup/backup-oauth.ts](../src/modules/backup/backup-oauth.ts) — 113 dòng.

Dependencies: `node:crypto`.

**OAuthSetupError** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Functions: `parseDesktopOAuthClient(json: string): { clientId: string; clientSecret: string; }` (dòng 5); `validateOAuthCallback(method: string \| undefined, requestUrl: string, state: string): OAuthCallback` (dòng 40); `updateOAuthEnv(current: string, values: OAuthEnvValues): string` (dòng 81).

Exports: `OAuthSetupError` (3), `parseDesktopOAuthClient` (5), `OAuthCallback` (34), `validateOAuthCallback` (40), `OAuthEnvValues` (78), `updateOAuthEnv` (81).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 34
export type OAuthCallback =
  | { kind: 'not_found' }
  | { kind: 'invalid' }
  | { kind: 'denied' }
  | { kind: 'code'; code: string };
// line 78
export type OAuthEnvValues = Record<(typeof OAUTH_ENV_KEYS)[number], string>;
```

### edutrack_be/src/modules/backup/backup.module.ts

[edutrack_be/src/modules/backup/backup.module.ts](../src/modules/backup/backup.module.ts) — 10 dòng.

Dependencies: `@nestjs/common`, `./backup.service`, `./google-drive.service`.

**BackupModule** (dòng 5) @Module({ providers: [BackupService, GoogleDriveService], exports: [BackupService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `BackupModule` (5).

### edutrack_be/src/modules/backup/backup.service.spec.ts

[edutrack_be/src/modules/backup/backup.service.spec.ts](../src/modules/backup/backup.service.spec.ts) — 153 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `mongoose`, `node:zlib`, `./backup.service`, `./google-drive.service`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 8: BackupService scheduling and export
- Dòng 61: compresses exported collections and prunes only after a successful upload
- Dòng 74: checks folder readiness before reading any database collection
- Dòng 83: does not publish a partial backup when any collection export fails
- Dòng 93: keeps old backups when upload fails and allows the next run to retry
- Dòng 101: requires a successful file ID before deleting old backups
- Dòng 106: rejects invalid retention before exporting data
- Dòng 110: does not overlap two scheduled backups
- Dòng 123: catches up a missed 02:00 backup when Render restarts later that day
- Dòng 127: does not create an early backup before 02:00 Vietnam time
- Dòng 133: does not repeat a successful backup from the current backup day
- Dòng 140: ignores a backup created before the current 02:00 boundary
- Dòng 147: does not assume there are no backups when the Drive history cannot be read

### edutrack_be/src/modules/backup/backup.service.ts

[edutrack_be/src/modules/backup/backup.service.ts](../src/modules/backup/backup.service.ts) — 240 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/schedule`, `@nestjs/mongoose`, `mongoose`, `zlib`, `util`, `./google-drive.service`.

**BackupService** (dòng 15) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 17 |  |  |
| maxBackups | 18 | number |  |
| isRunning | 19 |  |  |
| catchUpAfterStartup | 31 | public catchUpAfterStartup(): Promise<void> | @Timeout('backup-catch-up', 15_000) |
| handleScheduledBackup | 70 | public handleScheduledBackup(): Promise<void> | @Cron('0 2 * * *', { name: 'database-backup', timeZone: VIETNAM_TZ, }) |
| exportAllCollections | 156 | private exportAllCollections(): Promise<BackupPayload> |  |
| formatTimestamp | 205 | private formatTimestamp(date: Date): string |  |

Exports: `BackupService` (15).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 230
interface BackupPayload {
  metadata: {
    version: string;
    createdAt: string;
    databaseName: string;
    collectionCount: number;
    totalDocuments: number;
  };
  collections: Record<string, unknown[]>;
}
```

### edutrack_be/src/modules/backup/google-drive.service.spec.ts

[edutrack_be/src/modules/backup/google-drive.service.spec.ts](../src/modules/backup/google-drive.service.spec.ts) — 206 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `googleapis`, `./google-drive.service`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 18: GoogleDriveService backup destination
- Dòng 65: uses a scope that can access an externally created folder and supports Shared Drives
- Dòng 80: rejects My Drive for a service account even when it has Editor permissions
- Dòng 89: reports inaccessible folders with actionable configuration information
- Dòng 95: rejects a read-only destination
- Dòng 103: does not treat a folder URL as a configured folder ID
- Dòng 108: does not silently fall back to a service account when OAuth configuration is incomplete
- Dòng 113: accepts My Drive when using the owner OAuth refresh token
- Dòng 129: uploads to the configured Shared Drive folder and requires a confirmed file ID
- Dòng 145: paginates backups while excluding unrelated files from retention cleanup
- Dòng 168: propagates listing errors instead of reporting an empty backup history
- Dòng 174: does not delete files with invalid retention %s
- Dòng 183: keeps the latest backup and deletes only older backup files with Shared Drive support
- Dòng 196: reports cleanup failures instead of counting unsuccessful deletions

### edutrack_be/src/modules/backup/google-drive.service.ts

[edutrack_be/src/modules/backup/google-drive.service.ts](../src/modules/backup/google-drive.service.ts) — 303 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `googleapis`, `stream`.

**GoogleDriveService** (dòng 20) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 22 |  |  |
| drive | 23 | drive_v3.Drive \| null |  |
| folderId | 24 | string |  |
| authMode | 25 | 'service_account' \| 'oauth' \| null |  |
| initClient | 34 | private initClient(): void |  |
| isConfigured | 97 | public isConfigured(): boolean |  |
| getAuthMode | 101 | public getAuthMode() |  |
| checkBackupFolder | 105 | public checkBackupFolder(): Promise<{ name: string; sharedDrive: boolean }> |  |
| errorMessage | 152 | private errorMessage(error: unknown): string |  |
| uploadFile | 167 | public uploadFile(fileName: string, buffer: Buffer, mimeType: string = 'application/gzip'): Promise<{ fileId: string; webViewLink: string }> |  |
| listBackupFiles | 220 | public listBackupFiles(): Promise<drive_v3.Schema$File[]> |  |
| deleteFile | 254 | public deleteFile(fileId: string): Promise<void> |  |
| pruneOldBackups | 274 | public pruneOldBackups(keepCount: number): Promise<number> |  |

Exports: `GoogleDriveService` (20).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 7
interface ServiceAccountCredentials {
  type: string;
  project_id: string;
  private_key_id: string;
  private_key: string;
  client_email: string;
  client_id: string;
  auth_uri: string;
  token_uri: string;
  auth_provider_x509_cert_url: string;
  client_x509_cert_url: string;
}
```

### edutrack_be/src/modules/classes/attendance-tuition.ts

[edutrack_be/src/modules/classes/attendance-tuition.ts](../src/modules/classes/attendance-tuition.ts) — 30 dòng.

Dependencies: `../school-management/enums`, `./dto/take-attendance.dto`.

Functions: `resolveAttendanceTuition(status: AttendanceStatus, scheduleEventType: AttendanceScheduleEventType \| undefined, regularPrice: number, oneOnOnePrice: number)` (dòng 4).

Exports: `resolveAttendanceTuition` (4).

### edutrack_be/src/modules/classes/classes-attendance-pricing.spec.ts

[edutrack_be/src/modules/classes/classes-attendance-pricing.spec.ts](../src/modules/classes/classes-attendance-pricing.spec.ts) — 27 dòng.

Dependencies: `../school-management/enums`, `./attendance-tuition`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 4: attendance tuition pricing
- Dòng 5: uses the regular price for extra lessons
- Dòng 16: uses the one-on-one price only for one-on-one lessons

### edutrack_be/src/modules/classes/classes-attendance-reset.spec.ts

[edutrack_be/src/modules/classes/classes-attendance-reset.spec.ts](../src/modules/classes/classes-attendance-reset.spec.ts) — 364 dòng.

Dependencies: `class-transformer`, `class-validator`, `mongoose`, `./classes.service`, `./dto/take-attendance.dto`, `../school-management/enums`, `../schedules/schedule-conflicts.service`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 17: ClassesService clearing saved attendance
- Dòng 193: removes attendance and tuition and resets the session after every record is cleared
- Dòng 223: accepts the null status sent by the attendance UI
- Dòng 227: still completes the session and creates tuition when saving regular attendance
- Dòng 264: keeps the session completed while another saved record remains
- Dòng 289: blocks revocation before clearing and permits it after clearing all saved attendance
- Dòng 314: also resets an empty legacy session when saving a blank cell
- Dòng 320: rejects clearing attendance already included in a receipt
- Dòng 331: rejects clearing when billed tuition exists even if the attendance flag is stale
- Dòng 348: resets the status on the MongoDB standalone fallback path too

### edutrack_be/src/modules/classes/classes-price-delete.spec.ts

[edutrack_be/src/modules/classes/classes-price-delete.spec.ts](../src/modules/classes/classes-price-delete.spec.ts) — 275 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./classes.service`, `../school-management/enums`.

Functions: `query(value: T)` (dòng 28); `fixture(options: { versions?: (typeof initial)[]; standalone?: boolean; missingClass?: boolean; updateError?: boolean; updateConflict?: boolean; deletedCount?: number; } = {})` (dòng 37).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 122: Delete an incorrect class price
- Dòng 123: checks class ownership before starting a write or reading versions
- Dòng 137: refuses malformed IDs without writing
- Dòng 149: scopes versions to the teacher and class and refuses a foreign version
- Dòng 158: preserves %s
- Dòng 172: restores the previous price and date in the same transaction without changing tuition snapshots
- Dòng 204: can remove an intermediate price without replacing the current class price
- Dòng 219: restores a legacy baseline without exposing a 1970 application date
- Dòng 229: supports standalone MongoDB
- Dòng 241: restores the deleted version if the class update fails on standalone MongoDB
- Dòng 251: does not overwrite a concurrent class price update and restores the version
- Dòng 260: refuses an already removed version without updating the class
- Dòng 266: propagates transaction write errors so MongoDB can roll back

### edutrack_be/src/modules/classes/classes-price-history.spec.ts

[edutrack_be/src/modules/classes/classes-price-history.spec.ts](../src/modules/classes/classes-price-history.spec.ts) — 122 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./classes.service`, `../school-management/enums`.

Functions: `fixture(ownedClass: typeof classroom \| null = classroom, versions: unknown[] = [])` (dòng 10).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 45: Class price history
- Dòng 46: checks ownership before reading price versions and returns only public price fields
- Dòng 78: refuses a class that does not belong to the teacher without reading its history
- Dòng 86: returns the existing class price for legacy classes with no saved versions
- Dòng 100: represents the legacy baseline as the initial price instead of a misleading 1970 date

### edutrack_be/src/modules/classes/classes-schedule-guard.spec.ts

[edutrack_be/src/modules/classes/classes-schedule-guard.spec.ts](../src/modules/classes/classes-schedule-guard.spec.ts) — 77 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./classes.service`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 10: ClassesService schedule attendance guard
- Dòng 11: does not delete overrides or suspend the fixed schedule when attendance blocks removal

### edutrack_be/src/modules/classes/classes-temporary-content.spec.ts

[edutrack_be/src/modules/classes/classes-temporary-content.spec.ts](../src/modules/classes/classes-temporary-content.spec.ts) — 227 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./classes.service`, `./dto/create-temporary-schedule.dto`, `../schedules/dto/check-schedule.dto`, `../school-management/enums`.

Functions: `fixture()` (dòng 22).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 73: Temporary schedule with initial lesson content
- Dòng 74: saves %s content in the matching tenant/session with UTC hours
- Dòng 122: keeps content optional and does not materialize an empty session
- Dòng 145: rolls back the new override when content cannot be saved
- Dòng 168: does not save either record when conflict checking blocks creation
- Dòng 188: Initial lesson content validation
- Dòng 195: accepts content in both the creation and precheck requests
- Dòng 214: rejects invalid content: %j

### edutrack_be/src/modules/classes/classes.controller.ts

[edutrack_be/src/modules/classes/classes.controller.ts](../src/modules/classes/classes.controller.ts) — 444 dòng.

Dependencies: `@nestjs/common`, `@nestjs/platform-express`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `../students/dto/create-student.dto`, `./classes.service`, `../cloudinary/cloudinary.service`, `./dto/create-class.dto`, `./dto/create-fixed-schedule.dto`, `./dto/create-temporary-schedule.dto`, `./dto/enroll-existing-student.dto`, `./dto/enroll-existing-students.dto`, `./dto/query-classes.dto`, `./dto/remove-existing-students.dto`, `./dto/save-class-session-content.dto`, `./dto/take-attendance-batch.dto`, `./dto/update-class.dto`, `./dto/update-temporary-schedule.dto`, `./dto/take-attendance.dto`, `./dto/create-exam.dto`, `./dto/update-exam.dto`, `./dto/take-exam-scores-batch.dto`, `./dto/suspend-fixed-schedule.dto`, `./dto/resume-fixed-schedule.dto`, `./dto/update-enrollment-status.dto`.

**ClassesController** (dòng 44) @Controller('classes') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| findAll | 52 | public findAll(@CurrentUser() user: JwtUser, @Query() query: QueryClassesDto) | @Get() |
| create | 57 | public create(@CurrentUser() user: JwtUser, @Body() dto: CreateClassDto) | @Post() |
| uploadClassImage | 62 | public uploadClassImage(@UploadedFile() file?: UploadImageFile) | @Post('image') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024, }, }), ) |
| findDetail | 82 | public findDetail(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @Get(':classId') |
| findPriceHistory | 87 | public findPriceHistory(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @Get(':classId/price-history') |
| deletePriceVersion | 95 | public deletePriceVersion(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('priceVersionId') priceVersionId: string) | @Delete(':classId/price-history/:priceVersionId') |
| updateClass | 108 | public updateClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: UpdateClassDto) | @Patch(':classId') |
| archiveClass | 117 | public archiveClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @Delete(':classId') |
| getSchedules | 125 | public getSchedules(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @Get(':classId/schedules') |
| saveFixedSchedule | 133 | public saveFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: CreateFixedScheduleDto) | @Post(':classId/schedules/fixed') |
| previewSuspendFixedSchedule | 142 | public previewSuspendFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: SuspendFixedScheduleDto) | @Post(':classId/schedules/fixed/suspend-preview') |
| suspendFixedSchedule | 155 | public suspendFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: SuspendFixedScheduleDto) | @Post(':classId/schedules/fixed/suspend') |
| resumeFixedSchedule | 164 | public resumeFixedSchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: ResumeFixedScheduleDto) | @Post(':classId/schedules/fixed/resume') |
| createTemporarySchedule | 173 | public createTemporarySchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: CreateTemporaryScheduleDto) | @Post(':classId/schedules/temporary') |
| updateTemporarySchedule | 186 | public updateTemporarySchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('scheduleId') scheduleId: string, @Body() dto: UpdateTemporaryScheduleDto) | @Patch(':classId/schedules/temporary/:scheduleId') |
| revokeTemporarySchedule | 201 | public revokeTemporarySchedule(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('scheduleId') scheduleId: string) | @Delete(':classId/schedules/temporary/:scheduleId') |
| saveSessionContent | 214 | public saveSessionContent(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: SaveClassSessionContentDto) | @Post(':classId/schedules/session-content') |
| enrollExistingStudent | 223 | public enrollExistingStudent(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: EnrollExistingStudentDto) | @Post(':classId/students') |
| enrollExistingStudents | 236 | public enrollExistingStudents(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: EnrollExistingStudentsDto) | @Post(':classId/students/bulk') |
| createStudentAndEnroll | 249 | public createStudentAndEnroll(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: CreateStudentDto) | @Post(':classId/students/new') |
| removeStudentsFromClass | 262 | public removeStudentsFromClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: RemoveExistingStudentsDto) | @Post(':classId/students/bulk-remove') |
| updateStudentEnrollmentStatus | 275 | public updateStudentEnrollmentStatus(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Body() dto: UpdateEnrollmentStatusDto) | @Patch(':classId/students/:studentId/status') |
| hardDeleteStudentFromClass | 290 | public hardDeleteStudentFromClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string) | @Delete(':classId/students/:studentId/hard') |
| removeStudentFromClass | 303 | public removeStudentFromClass(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string) | @Delete(':classId/students/:studentId') |
| getAttendance | 316 | public getAttendance(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Query('date') date: string, @Query('startTime') startTime: string, @Query('endTime') endTime: string) | @Get(':classId/attendance') |
| getAttendanceSheet | 333 | public getAttendanceSheet(@CurrentUser() user: JwtUser, @Param('id') classId: string) | @Get(':id/attendance-sheet') |
| takeAttendanceBatch | 341 | public takeAttendanceBatch(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Body() dto: TakeAttendanceBatchDto) | @Post(':id/attendance-batch') |
| getAttendanceOverview | 350 | public getAttendanceOverview(@CurrentUser() user: JwtUser, @Param('classId') classId: string) | @Get(':classId/attendance-overview') |
| takeAttendance | 358 | public takeAttendance(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Body() dto: TakeAttendanceDto) | @Post(':classId/attendance') |
| getExamSheet | 369 | public getExamSheet(@CurrentUser() user: JwtUser, @Param('id') classId: string) | @Get(':id/exam-sheet') |
| createExam | 374 | public createExam(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Body() dto: CreateExamDto) | @Post(':id/exams') |
| updateExam | 383 | public updateExam(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Param('examId') examId: string, @Body() dto: UpdateExamDto) | @Patch(':id/exams/:examId') |
| deleteExam | 393 | public deleteExam(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Param('examId') examId: string) | @Delete(':id/exams/:examId') |
| uploadExamFile | 402 | public uploadExamFile(@UploadedFile() file?: UploadImageFile) | @Post(':id/exams/file') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024, // 5MB }, }), ) |
| takeExamScoresBatch | 417 | public takeExamScoresBatch(@CurrentUser() user: JwtUser, @Param('id') classId: string, @Body() dto: TakeExamScoresBatchDto) | @Post(':id/exam-scores') |
| uploadExamEvidenceImage | 426 | public uploadExamEvidenceImage(@UploadedFile() file?: UploadImageFile) | @Post(':id/exam-scores/evidence') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024, // 5MB }, }), ) |

Exports: `ClassesController` (44).

### edutrack_be/src/modules/classes/classes.module.ts

[edutrack_be/src/modules/classes/classes.module.ts](../src/modules/classes/classes.module.ts) — 22 dòng.

Dependencies: `@nestjs/common`, `../school-management/school-management.module`, `../students/students.module`, `../schedules/schedules.module`, `../cloudinary/cloudinary.module`, `./classes.controller`, `./classes.service`, `./listeners/class-enrollment.listener`.

**ClassesModule** (dòng 10) @Module({ imports: [ SchoolManagementModule, StudentsModule, SchedulesModule, CloudinaryModule, ], controllers: [ClassesController], providers: [ClassesService, ClassEnrollmentListener], exports: [ClassesService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `ClassesModule` (10).

### edutrack_be/src/modules/classes/classes.service.ts

[edutrack_be/src/modules/classes/classes.service.ts](../src/modules/classes/classes.service.ts) — 3525 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `mongoose`, `../../common/utils/search-normalizer`, `../../common/utils/vietnam-time`, `../school-management/enums`, `../school-management/schemas/class.schema`, `../school-management/schemas/class-price-version.schema`, `../school-management/schemas/class-session.schema`, `../school-management/schemas/attendance.schema`, `../school-management/schemas/tuition-entry.schema`, `../school-management/schemas/exam.schema`, `../school-management/schemas/exam-score.schema`, `../school-management/schemas/class-enrollment.schema`, `../school-management/schemas/schedule-version.schema`, `../school-management/schemas/schedule-override.schema`, `../school-management/schemas/student.schema`, `../students/dto/create-student.dto`, `../students/students.service`, `../schedules/schedules.service`, `../schedules/schedule-conflicts.service`, `./dto/create-class.dto`, `./dto/create-fixed-schedule.dto`, `./dto/create-temporary-schedule.dto`, `./dto/query-classes.dto`, `./dto/save-class-session-content.dto`, `./dto/update-class.dto`, `./dto/update-temporary-schedule.dto`, `./dto/take-attendance.dto`, `./dto/take-attendance-batch.dto`, `./dto/create-exam.dto`, `./dto/update-exam.dto`, `./dto/take-exam-scores-batch.dto`, `./dto/suspend-fixed-schedule.dto`, `./dto/resume-fixed-schedule.dto`, `./dto/update-enrollment-status.dto`, `./attendance-tuition`.

**ClassesService** (dòng 288) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| create | 317 | public create(teacherId: string, dto: CreateClassDto) |  |
| findAll | 354 | public findAll(teacherId: string, query: QueryClassesDto = {}) |  |
| findDetail | 427 | public findDetail(teacherId: string, classId: string) |  |
| updateClass | 445 | public updateClass(teacherId: string, classId: string, dto: UpdateClassDto) |  |
| archiveClass | 577 | public archiveClass(teacherId: string, classId: string) |  |
| getSchedules | 610 | public getSchedules(teacherId: string, classId: string): Promise<ClassScheduleOverviewResponse> |  |
| saveFixedSchedule | 652 | public saveFixedSchedule(teacherId: string, classId: string, dto: CreateFixedScheduleDto) |  |
| saveFixedScheduleLocked | 662 | private saveFixedScheduleLocked(teacherId: string, classId: string, dto: CreateFixedScheduleDto) |  |
| suspendFixedSchedule | 752 | public suspendFixedSchedule(teacherId: string, classId: string, dto: SuspendFixedScheduleDto) |  |
| previewSuspendFixedSchedule | 817 | public previewSuspendFixedSchedule(teacherId: string, classId: string, suspendFromDate: string) |  |
| resumeFixedSchedule | 848 | public resumeFixedSchedule(teacherId: string, classId: string, dto: ResumeFixedScheduleDto) |  |
| createTemporarySchedule | 943 | public createTemporarySchedule(teacherId: string, classId: string, dto: CreateTemporaryScheduleDto) |  |
| createTemporaryScheduleLocked | 953 | private createTemporaryScheduleLocked(teacherId: string, classId: string, dto: CreateTemporaryScheduleDto) |  |
| updateTemporarySchedule | 1009 | public updateTemporarySchedule(teacherId: string, classId: string, scheduleId: string, dto: UpdateTemporaryScheduleDto) |  |
| updateTemporaryScheduleLocked | 1020 | private updateTemporaryScheduleLocked(teacherId: string, classId: string, scheduleId: string, dto: UpdateTemporaryScheduleDto) |  |
| revokeTemporarySchedule | 1095 | public revokeTemporarySchedule(teacherId: string, classId: string, scheduleId: string) |  |
| revokeTemporaryScheduleLocked | 1105 | private revokeTemporaryScheduleLocked(teacherId: string, classId: string, scheduleId: string) |  |
| saveSessionContent | 1135 | public saveSessionContent(teacherId: string, classId: string, dto: SaveClassSessionContentDto): Promise<ClassSessionResponse> |  |
| enrollExistingStudent | 1218 | public enrollExistingStudent(teacherId: string, classId: string, studentId: string) |  |
| enrollExistingStudents | 1237 | public enrollExistingStudents(teacherId: string, classId: string, studentIds: string[]): Promise<EnrollmentBulkResponse> |  |
| createStudentAndEnroll | 1282 | public createStudentAndEnroll(teacherId: string, classId: string, dto: CreateStudentDto) |  |
| removeStudentFromClass | 1316 | public removeStudentFromClass(teacherId: string, classId: string, studentId: string) |  |
| removeStudentsFromClass | 1358 | public removeStudentsFromClass(teacherId: string, classId: string, studentIds: string[]): Promise<RemoveStudentsBulkResponse> |  |
| getAttendance | 1423 | public getAttendance(teacherId: string, classId: string, dateString: string, startTimeString: string, endTimeString: string) |  |
| getAttendanceSheet | 1518 | public getAttendanceSheet(teacherId: string, classId: string) |  |
| takeAttendanceBatch | 1600 | public takeAttendanceBatch(teacherId: string, classId: string, dto: TakeAttendanceBatchDto) |  |
| takeAttendanceBatchLocked | 1610 | private takeAttendanceBatchLocked(teacherId: string, classId: string, dto: TakeAttendanceBatchDto) |  |
| takeAttendance | 1657 | public takeAttendance(teacherId: string, classId: string, dto: TakeAttendanceDto) |  |
| takeAttendanceLocked | 1667 | private takeAttendanceLocked(teacherId: string, classId: string, dto: TakeAttendanceDto) |  |
| saveAttendanceForSession | 1696 | private saveAttendanceForSession(teacherId: string, classId: string, dto: TakeAttendanceDto, dbSession?: ClientSession) |  |
| resolveSessionScheduleType | 2000 | private resolveSessionScheduleType(scheduleEventType?: AttendanceScheduleEventType) |  |
| getAttendanceOverview | 2022 | public getAttendanceOverview(teacherIdStr: string, classIdStr: string) |  |
| getPopulatedAttendanceSession | 2071 | private getPopulatedAttendanceSession(session: Types.ObjectId \| PopulatedAttendanceSession \| null \| undefined): PopulatedAttendanceSession \| null |  |
| getAttendanceSessionId | 2086 | private getAttendanceSessionId(session: Types.ObjectId \| PopulatedAttendanceSession \| null \| undefined) |  |
| findBilledTuitionLocks | 2100 | private findBilledTuitionLocks(teacherId: Types.ObjectId, classId: Types.ObjectId, attendanceIdValues: ObjectIdValue[], sessionIdValues: ObjectIdValue[], studentIdValues: ObjectIdValue[], dbSession?: ClientSession): Promise<AttendanceBillingLocks> |  |
| hasBilledTuitionEntry | 2164 | private hasBilledTuitionEntry(teacherId: Types.ObjectId, classId: Types.ObjectId, sessionId: Types.ObjectId, studentId: Types.ObjectId, attendanceId?: Types.ObjectId, dbSession?: ClientSession) |  |
| toUniqueObjectIds | 2189 | private toUniqueObjectIds(values: ObjectIdValue[]) |  |
| calculateAttendanceSummary | 2209 | private calculateAttendanceSummary(records: AttendanceSummaryRecord[]) |  |
| resolveClassColorIndex | 2233 | private resolveClassColorIndex(teacherId: Types.ObjectId, requestedColorIndex?: number) |  |
| normalizeColorIndex | 2264 | private normalizeColorIndex(colorIndex: number) |  |
| normalizeColorHex | 2272 | private normalizeColorHex(colorHex: string \| undefined) |  |
| countActiveStudentsInClass | 2286 | private countActiveStudentsInClass(teacherId: Types.ObjectId, classId: Types.ObjectId) |  |
| deactivateClassEnrollments | 2299 | private deactivateClassEnrollments(teacherId: Types.ObjectId, classId: Types.ObjectId) |  |
| findClassForTeacherOrThrow | 2320 | private findClassForTeacherOrThrow(teacherId: string, classId: string \| Types.ObjectId, session?: ClientSession) |  |
| findActiveStudentsInClass | 2347 | private findActiveStudentsInClass(teacherId: string, classId: Types.ObjectId) |  |
| createActiveEnrollment | 2374 | private createActiveEnrollment(teacherId: string, classId: Types.ObjectId, studentId: Types.ObjectId, session?: ClientSession) |  |
| createStudentEnrollmentEntities | 2438 | private createStudentEnrollmentEntities(teacherId: string, classId: string, dto: CreateStudentDto, session?: ClientSession): Promise<StudentEnrollmentCreationResult> |  |
| toClassResponse | 2463 | private toClassResponse(classroom: ClassDocument, studentCount: number, latestFixedSchedule: LatestFixedScheduleResponse \| null = null): ClassResponse |  |
| findPriceHistory | 2485 | public findPriceHistory(teacherId: string, classId: string) |  |
| deletePriceVersion | 2514 | public deletePriceVersion(teacherId: string, classId: string, priceVersionId: string) |  |
| resolvePriceEffectiveFrom | 2638 | private resolvePriceEffectiveFrom(value?: string) |  |
| ensureClassPriceBaseline | 2646 | private ensureClassPriceBaseline(teacherId: Types.ObjectId, classroom: ClassDocument) |  |
| upsertClassPriceVersion | 2672 | private upsertClassPriceVersion(teacherId: Types.ObjectId, classId: Types.ObjectId, price: PriceSnapshot, effectiveFrom: Date) |  |
| findClassPriceForDate | 2704 | private findClassPriceForDate(teacherId: Types.ObjectId, classroom: ClassDocument, sessionDate: Date, dbSession?: ClientSession): Promise<PriceSnapshot> |  |
| getFallbackClassPrice | 2727 | private getFallbackClassPrice(classroom: ClassDocument): PriceSnapshot |  |
| normalizeSlot | 2734 | private normalizeSlot(slot: ScheduleSlotDto): ClassScheduleSlotResponse |  |
| buildTemporarySchedulePayload | 2750 | private buildTemporarySchedulePayload(dto: CreateTemporaryScheduleDto) |  |
| buildOptionalTemporaryTimePayload | 2814 | private buildOptionalTemporaryTimePayload(startTime: string \| undefined, endTime: string \| undefined) |  |
| findLatestFixedScheduleMap | 2834 | private findLatestFixedScheduleMap(teacherId: Types.ObjectId, classIds: Types.ObjectId[]) |  |
| findLatestFixedSchedule | 2867 | private findLatestFixedSchedule(teacherId: Types.ObjectId, classId: Types.ObjectId) |  |
| toLatestFixedScheduleResponse | 2883 | private toLatestFixedScheduleResponse(schedule: LeanScheduleVersion): LatestFixedScheduleResponse |  |
| toScheduleOverrideResponse | 2897 | private toScheduleOverrideResponse(schedule: LeanScheduleOverride \| ScheduleOverrideDocument): ScheduleOverrideResponse |  |
| toClassSessionResponse | 2920 | private toClassSessionResponse(session: ClassSessionDocument): ClassSessionResponse |  |
| toVietnamScheduleSlot | 2940 | private toVietnamScheduleSlot(slot: ClassScheduleSlotResponse, timeStorage?: 'utc' \| 'vietnam') |  |
| toVietnamTime | 2957 | private toVietnamTime(time: string \| undefined, timeStorage?: 'utc' \| 'vietnam') |  |
| toEnrollmentResponse | 2968 | private toEnrollmentResponse(enrollment: ClassEnrollmentDocument, student: StudentDocument): EnrollmentResponse |  |
| getEnrollmentErrorMessage | 2983 | private getEnrollmentErrorMessage(error: unknown) |  |
| toObjectId | 3014 | private toObjectId(value: string, fieldName: string) |  |
| parseDate | 3022 | private parseDate(value: string, label: string) |  |
| toVietnamDateKey | 3054 | private toVietnamDateKey(date: Date) |  |
| getCurrentVietnamDate | 3063 | private getCurrentVietnamDate() |  |
| requireDate | 3067 | private requireDate(value: string \| undefined, label: string) |  |
| requireTime | 3075 | private requireTime(value: string \| undefined, label: string) |  |
| getPreviousMoment | 3083 | private getPreviousMoment(date: Date) |  |
| isStartBeforeEnd | 3087 | private isStartBeforeEnd(startTime: string, endTime: string) |  |
| buildClassSessionSourceKey | 3091 | private buildClassSessionSourceKey(classId: string, date: string, startTime: string, endTime: string) |  |
| updateStudentEnrollmentStatus | 3100 | public updateStudentEnrollmentStatus(teacherId: string, classId: string, studentId: string, dto: UpdateEnrollmentStatusDto) |  |
| getEnrollmentDetail | 3137 | private getEnrollmentDetail(enrollment: ClassEnrollmentDocument) |  |
| hardDeleteStudentFromClass | 3148 | public hardDeleteStudentFromClass(teacherId: string, classId: string, studentId: string) |  |
| getExamSheet | 3197 | public getExamSheet(teacherIdStr: string, classIdStr: string) |  |
| createExam | 3243 | public createExam(teacherIdStr: string, classIdStr: string, dto: CreateExamDto) |  |
| updateExam | 3277 | public updateExam(teacherIdStr: string, classIdStr: string, examIdStr: string, dto: UpdateExamDto) |  |
| deleteExam | 3320 | public deleteExam(teacherIdStr: string, classIdStr: string, examIdStr: string) |  |
| takeExamScoresBatch | 3369 | public takeExamScoresBatch(teacherIdStr: string, classIdStr: string, dto: TakeExamScoresBatchDto) |  |
| isDuplicateKeyError | 3486 | private isDuplicateKeyError(error: unknown) |  |
| isTransactionUnsupportedError | 3495 | private isTransactionUnsupportedError(error: unknown) |  |
| getErrorCode | 3512 | private getErrorCode(error: unknown) |  |

Exports: `ClassScheduleSlotResponse` (98), `LatestFixedScheduleResponse` (104), `ScheduleOverrideResponse` (112), `ClassSessionResponse` (125), `ClassResponse` (137), `ClassDetailResponse` (153), `ClassScheduleOverviewResponse` (157), `EnrollmentResponse` (164), `EnrollmentBulkError` (174), `EnrollmentBulkResponse` (180), `RemoveStudentsBulkResponse` (188), `ClassesService` (288).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 98
export type ClassScheduleSlotResponse = {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
};
// line 104
export type LatestFixedScheduleResponse = {
  id: string;
  version: number;
  effectiveFrom: Date;
  effectiveTo?: Date | null;
  schedules: ClassScheduleSlotResponse[];
};
// line 112
export type ScheduleOverrideResponse = {
  id: string;
  classId: string;
  action: ScheduleOverrideAction;
  originalDate?: Date;
  originalStartTime?: string;
  originalEndTime?: string;
  newDate?: Date;
  startTime?: string;
  endTime?: string;
  reason?: string;
};
// line 125
export type ClassSessionResponse = {
  id: string;
  classId: string;
  date: Date;
  startTime: string;
  endTime: string;
  scheduleType: ScheduleType;
  status: SessionStatus;
  topic?: string;
  content?: string;
};
// line 137
export type ClassResponse = {
  id: string;
  teacherId: string;
  name: string;
  description?: string;
  imageUrl: string;
  colorIndex: number;
  colorHex?: string;
  regularPrice: number;
  makeupPrice: number;
  priceEffectiveFrom?: Date | null;
  status: ClassStatus;
  studentCount: number;
  latestFixedSchedule: LatestFixedScheduleResponse | null;
};
// line 153
export type ClassDetailResponse = ClassResponse & {
  students: StudentResponse[];
};
// line 157
export type ClassScheduleOverviewResponse = {
  fixedSchedules: LatestFixedScheduleResponse[];
  latestFixedSchedule: LatestFixedScheduleResponse | null;
  isFixedScheduleSuspended: boolean;
  temporarySchedules: ScheduleOverrideResponse[];
};
// line 164
export type EnrollmentResponse = {
  id: string;
  classId: string;
  studentId: string;
  status: EnrollmentStatus;
  joinedAt: Date;
  leftAt?: Date | null;
  student: StudentResponse;
};
// line 174
export type EnrollmentBulkError = {
  studentId: string;
  studentName?: string;
  message: string;
};
// line 180
export type EnrollmentBulkResponse = {
  totalCount: number;
  successCount: number;
  failedCount: number;
  enrollments: EnrollmentResponse[];
  errors: EnrollmentBulkError[];
};
// line 188
export type RemoveStudentsBulkResponse = {
  totalCount: number;
  successCount: number;
  failedCount: number;
  removedStudents: StudentResponse[];
  errors: EnrollmentBulkError[];
};
// line 196
type LeanScheduleVersion = {
  _id: Types.ObjectId;
  classId: Types.ObjectId;
  version: number;
  effectiveFrom: Date;
  effectiveTo?: Date | null;
  timeStorage?: 'utc' | 'vietnam';
  schedules?: Array<{
    dayOfWeek: number;
    startTime: string;
    endTime: string;
  }>;
};
// line 210
type EnrollmentCount = {
  _id: Types.ObjectId;
  count: number;
};
// line 215
type StudentEnrollmentCreationResult = {
  enrollment: ClassEnrollmentDocument;
  student: StudentDocument;
};
// line 220
type PriceSnapshot = {
  regularPrice: number;
  makeupPrice: number;
};
// line 225
type LeanScheduleOverride = {
  _id: Types.ObjectId;
  classId: Types.ObjectId;
  action: ScheduleOverrideAction;
  originalDate?: Date;
  originalStartTime?: string;
  originalEndTime?: string;
  newDate?: Date;
  startTime?: string;
  endTime?: string;
  reason?: string;
  timeStorage?: 'utc' | 'vietnam';
};
// line 239
type PopulatedAttendanceStudent = {
  _id: Types.ObjectId;
  fullName: string;
  studentCode: string;
  avatarUrl?: string;
};
// line 246
type LeanAttendanceWithStudent = {
  _id: Types.ObjectId;
  studentId: PopulatedAttendanceStudent;
  status: AttendanceStatus;
  note?: string;
  isBilled?: boolean;
};
// line 254
type PopulatedAttendanceSession = {
  _id: Types.ObjectId;
  date: Date;
  startTime: string;
  endTime: string;
  timeStorage?: 'utc' | 'vietnam';
};
// line 262
type LeanAttendanceSheetRecord = {
  _id: Types.ObjectId;
  sessionId?: Types.ObjectId | PopulatedAttendanceSession | null;
  studentId: Types.ObjectId;
  status: AttendanceStatus;
  note?: string;
  isBilled?: boolean;
};
// line 271
type LeanBilledTuitionLock = {
  attendanceId?: Types.ObjectId | null;
  sessionId?: Types.ObjectId | null;
  studentId?: Types.ObjectId | null;
};
// line 277
type AttendanceSummaryRecord = {
  status: AttendanceStatus;
};
// line 281
type AttendanceBillingLocks = {
  attendanceIds: Set<string>;
  sessionStudentKeys: Set<string>;
};
// line 286
type ObjectIdValue = Types.ObjectId | string | null | undefined;
```

### edutrack_be/src/modules/classes/dto/create-class.dto.ts

[edutrack_be/src/modules/classes/dto/create-class.dto.ts](../src/modules/classes/dto/create-class.dto.ts) — 57 dòng.

Dependencies: `class-transformer`, `class-validator`.

**CreateClassDto** (dòng 14)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| name | 15 | string | @IsString() @MaxLength(120) |
| description | 19 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |
| imageUrl | 24 | string (optional) | @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(500) |
| colorIndex | 29 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(7) |
| colorHex | 36 | string (optional) | @IsOptional() @IsString() @Matches(/^#([0-9a-fA-F]{6})$/, { message: 'Màu lớp học phải có dạng #RRGGBB.', }) |
| regularPrice | 43 | number | @Type(() => Number) @IsInt() @Min(0) |
| makeupPrice | 48 | number | @Type(() => Number) @IsInt() @Min(0) |
| priceEffectiveFrom | 53 | string (optional) | @IsOptional() @IsDateString() |

Exports: `CreateClassDto` (14).

### edutrack_be/src/modules/classes/dto/create-exam.dto.ts

[edutrack_be/src/modules/classes/dto/create-exam.dto.ts](../src/modules/classes/dto/create-exam.dto.ts) — 35 dòng.

Dependencies: `class-validator`.

**CreateExamDto** (dòng 10)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| title | 11 | string | @IsString() @IsNotEmpty({ message: 'Tên bài kiểm tra không được để trống.' }) |
| testDate | 15 | string | @IsDateString({}, { message: 'Ngày kiểm tra không hợp lệ.' }) @IsNotEmpty({ message: 'Ngày kiểm tra không được để trống.' }) |
| maxScore | 19 | number | @IsNumber() @Min(0, { message: 'Điểm tối đa không được nhỏ hơn 0.' }) |
| description | 23 | string (optional) | @IsString() @IsOptional() |
| fileUrl | 27 | string (optional) | @IsString() @IsOptional() |
| fileName | 31 | string (optional) | @IsString() @IsOptional() |

Exports: `CreateExamDto` (10).

### edutrack_be/src/modules/classes/dto/create-fixed-schedule.dto.ts

[edutrack_be/src/modules/classes/dto/create-fixed-schedule.dto.ts](../src/modules/classes/dto/create-fixed-schedule.dto.ts) — 39 dòng.

Dependencies: `class-transformer`, `class-validator`.

**ScheduleSlotDto** (dòng 15)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| dayOfWeek | 16 | number | @Type(() => Number) @IsInt() @Min(1) @Max(7) |
| startTime | 22 | string | @Matches(timePattern) |
| endTime | 25 | string | @Matches(timePattern) |

**CreateFixedScheduleDto** (dòng 29)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| effectiveFrom | 30 | string | @IsDateString() |
| schedules | 33 | ScheduleSlotDto[] | @IsArray() @ArrayMinSize(1) @ValidateNested({ each: true }) @Type(() => ScheduleSlotDto) |

Exports: `ScheduleSlotDto` (15), `CreateFixedScheduleDto` (29).

### edutrack_be/src/modules/classes/dto/create-temporary-schedule.dto.ts

[edutrack_be/src/modules/classes/dto/create-temporary-schedule.dto.ts](../src/modules/classes/dto/create-temporary-schedule.dto.ts) — 56 dòng.

Dependencies: `class-validator`, `../../school-management/enums`.

**CreateTemporaryScheduleDto** (dòng 13)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| action | 14 | ScheduleOverrideAction | @IsEnum(ScheduleOverrideAction) |
| originalDate | 17 | string (optional) | @IsOptional() @IsDateString() |
| originalStartTime | 21 | string (optional) | @IsOptional() @Matches(timePattern) |
| originalEndTime | 25 | string (optional) | @IsOptional() @Matches(timePattern) |
| newDate | 29 | string (optional) | @IsOptional() @IsDateString() |
| startTime | 33 | string (optional) | @IsOptional() @Matches(timePattern) |
| endTime | 37 | string (optional) | @IsOptional() @Matches(timePattern) |
| reason | 41 | string (optional) | @IsOptional() @IsString() @MaxLength(300) |
| topic | 46 | string (optional) | @IsOptional() @IsString() @MaxLength(160) |
| content | 51 | string (optional) | @IsOptional() @IsString() @MaxLength(1200) |

Exports: `CreateTemporaryScheduleDto` (13).

### edutrack_be/src/modules/classes/dto/enroll-existing-student.dto.ts

[edutrack_be/src/modules/classes/dto/enroll-existing-student.dto.ts](../src/modules/classes/dto/enroll-existing-student.dto.ts) — 7 dòng.

Dependencies: `class-validator`.

**EnrollExistingStudentDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentId | 4 | string | @IsMongoId() |

Exports: `EnrollExistingStudentDto` (3).

### edutrack_be/src/modules/classes/dto/enroll-existing-students.dto.ts

[edutrack_be/src/modules/classes/dto/enroll-existing-students.dto.ts](../src/modules/classes/dto/enroll-existing-students.dto.ts) — 15 dòng.

Dependencies: `class-validator`.

**EnrollExistingStudentsDto** (dòng 8)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentIds | 9 | string[] | @IsArray() @ArrayMinSize(1) @ArrayMaxSize(50) @IsMongoId({ each: true }) |

Exports: `EnrollExistingStudentsDto` (8).

### edutrack_be/src/modules/classes/dto/query-classes.dto.ts

[edutrack_be/src/modules/classes/dto/query-classes.dto.ts](../src/modules/classes/dto/query-classes.dto.ts) — 8 dòng.

Dependencies: `class-validator`.

**QueryClassesDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| search | 4 | string (optional) | @IsOptional() @IsString() |

Exports: `QueryClassesDto` (3).

### edutrack_be/src/modules/classes/dto/remove-existing-students.dto.ts

[edutrack_be/src/modules/classes/dto/remove-existing-students.dto.ts](../src/modules/classes/dto/remove-existing-students.dto.ts) — 15 dòng.

Dependencies: `class-validator`.

**RemoveExistingStudentsDto** (dòng 8)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentIds | 9 | string[] | @IsArray() @ArrayMinSize(1) @ArrayMaxSize(50) @IsMongoId({ each: true }) |

Exports: `RemoveExistingStudentsDto` (8).

### edutrack_be/src/modules/classes/dto/resume-fixed-schedule.dto.spec.ts

[edutrack_be/src/modules/classes/dto/resume-fixed-schedule.dto.spec.ts](../src/modules/classes/dto/resume-fixed-schedule.dto.spec.ts) — 48 dòng.

Dependencies: `@nestjs/common`, `./resume-fixed-schedule.dto`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 13: Resume fixed schedule request validation
- Dòng 14: accepts the existing keep-schedule payload
- Dòng 19: accepts optional replacement slots and transforms their weekday
- Dòng 26: rejects an invalid or unexpected replacement schedule: %j

### edutrack_be/src/modules/classes/dto/resume-fixed-schedule.dto.ts

[edutrack_be/src/modules/classes/dto/resume-fixed-schedule.dto.ts](../src/modules/classes/dto/resume-fixed-schedule.dto.ts) — 22 dòng.

Dependencies: `class-transformer`, `class-validator`, `./create-fixed-schedule.dto`.

**ResumeFixedScheduleDto** (dòng 11)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| resumeFrom | 12 | string | @IsDateString() |
| schedules | 15 | ScheduleSlotDto[] (optional) | @IsOptional() @IsArray() @ArrayMinSize(1) @ValidateNested({ each: true }) @Type(() => ScheduleSlotDto) |

Exports: `ResumeFixedScheduleDto` (11).

### edutrack_be/src/modules/classes/dto/save-class-session-content.dto.ts

[edutrack_be/src/modules/classes/dto/save-class-session-content.dto.ts](../src/modules/classes/dto/save-class-session-content.dto.ts) — 37 dòng.

Dependencies: `class-validator`, `../../school-management/enums`.

**SaveClassSessionContentDto** (dòng 13)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| date | 14 | string | @IsDateString() |
| startTime | 17 | string | @Matches(timePattern) |
| endTime | 20 | string | @Matches(timePattern) |
| scheduleType | 23 | ScheduleType (optional) | @IsOptional() @IsEnum(ScheduleType) |
| topic | 27 | string (optional) | @IsOptional() @IsString() @MaxLength(160) |
| content | 32 | string (optional) | @IsOptional() @IsString() @MaxLength(1200) |

Exports: `SaveClassSessionContentDto` (13).

### edutrack_be/src/modules/classes/dto/suspend-fixed-schedule.dto.ts

[edutrack_be/src/modules/classes/dto/suspend-fixed-schedule.dto.ts](../src/modules/classes/dto/suspend-fixed-schedule.dto.ts) — 12 dòng.

Dependencies: `class-validator`.

**SuspendFixedScheduleDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| suspendFrom | 4 | string | @IsDateString() |
| reason | 7 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |

Exports: `SuspendFixedScheduleDto` (3).

### edutrack_be/src/modules/classes/dto/take-attendance-batch.dto.ts

[edutrack_be/src/modules/classes/dto/take-attendance-batch.dto.ts](../src/modules/classes/dto/take-attendance-batch.dto.ts) — 11 dòng.

Dependencies: `class-transformer`, `class-validator`, `./take-attendance.dto`.

**TakeAttendanceBatchDto** (dòng 5)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| sessions | 6 | TakeAttendanceDto[] | @IsArray() @ValidateNested({ each: true }) @Type(() => TakeAttendanceDto) |

Exports: `TakeAttendanceBatchDto` (5).

### edutrack_be/src/modules/classes/dto/take-attendance.dto.ts

[edutrack_be/src/modules/classes/dto/take-attendance.dto.ts](../src/modules/classes/dto/take-attendance.dto.ts) — 53 dòng.

Dependencies: `class-transformer`, `class-validator`, `../../school-management/enums`.

**TakeAttendanceRecordDto** (dòng 20)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentId | 21 | string | @IsMongoId() |
| status | 24 | AttendanceStatus (optional) | @IsOptional() @IsEnum(AttendanceStatus) |
| note | 28 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |

**TakeAttendanceDto** (dòng 34)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| date | 35 | string | @IsDateString() |
| startTime | 38 | string | @Matches(timePattern) |
| endTime | 41 | string | @Matches(timePattern) |
| scheduleEventType | 44 | AttendanceScheduleEventType (optional) | @IsOptional() @IsIn(['fixed', 'extra', 'one_on_one', 'reschedule', 'manual']) |
| records | 48 | TakeAttendanceRecordDto[] | @IsArray() @ValidateNested({ each: true }) @Type(() => TakeAttendanceRecordDto) |

Exports: `AttendanceScheduleEventType` (17), `TakeAttendanceRecordDto` (20), `TakeAttendanceDto` (34).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 17
export type AttendanceScheduleEventType =
  'fixed' | 'extra' | 'one_on_one' | 'reschedule' | 'manual';
```

### edutrack_be/src/modules/classes/dto/take-exam-scores-batch.dto.ts

[edutrack_be/src/modules/classes/dto/take-exam-scores-batch.dto.ts](../src/modules/classes/dto/take-exam-scores-batch.dto.ts) — 53 dòng.

Dependencies: `class-transformer`, `class-validator`.

**ExamScoreEntryDto** (dòng 15)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| examId | 16 | string | @IsMongoId({ message: 'ID bài kiểm tra không hợp lệ.' }) @IsNotEmpty({ message: 'ID bài kiểm tra không được để trống.' }) |
| studentId | 20 | string | @IsMongoId({ message: 'ID học sinh không hợp lệ.' }) @IsNotEmpty({ message: 'ID học sinh không được để trống.' }) |
| score | 24 | number \| null (optional) | @IsOptional() @ValidateIf( (entry: ExamScoreEntryDto) => entry.score !== null && entry.score !== undefined, ) @IsNumber( { allowInfinity: false, allowNaN: false }, { message: 'Điểm số phải là một số.' }, ) @Min(0, { message: 'Điểm số không được nhỏ hơn 0.' }) |
| note | 36 | string (optional) | @IsString() @IsOptional() @MaxLength(80, { message: 'Ghi chú điểm không được vượt quá 80 ký tự.' }) |
| evidenceImages | 41 | string[] (optional) | @IsArray() @IsString({ each: true }) @IsOptional() |

**TakeExamScoresBatchDto** (dòng 47)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| scores | 48 | ExamScoreEntryDto[] | @IsArray() @ValidateNested({ each: true }) @Type(() => ExamScoreEntryDto) |

Exports: `ExamScoreEntryDto` (15), `TakeExamScoresBatchDto` (47).

### edutrack_be/src/modules/classes/dto/update-class.dto.ts

[edutrack_be/src/modules/classes/dto/update-class.dto.ts](../src/modules/classes/dto/update-class.dto.ts) — 66 dòng.

Dependencies: `class-transformer`, `class-validator`, `../../school-management/enums`.

**UpdateClassDto** (dòng 16)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| name | 17 | string (optional) | @IsOptional() @IsString() @MaxLength(120) |
| description | 22 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |
| imageUrl | 27 | string (optional) | @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(500) |
| colorIndex | 32 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(7) |
| colorHex | 39 | string (optional) | @IsOptional() @IsString() @Matches(/^#([0-9a-fA-F]{6})$/, { message: 'Màu lớp học phải có dạng #RRGGBB.', }) |
| regularPrice | 46 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(0) |
| makeupPrice | 52 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(0) |
| priceEffectiveFrom | 58 | string (optional) | @IsOptional() @IsDateString() |
| status | 62 | ClassStatus (optional) | @IsOptional() @IsEnum(ClassStatus) |

Exports: `UpdateClassDto` (16).

### edutrack_be/src/modules/classes/dto/update-enrollment-status.dto.ts

[edutrack_be/src/modules/classes/dto/update-enrollment-status.dto.ts](../src/modules/classes/dto/update-enrollment-status.dto.ts) — 13 dòng.

Dependencies: `class-validator`, `../../school-management/enums`.

**UpdateEnrollmentStatusDto** (dòng 4)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| status | 5 | EnrollmentStatus | @IsEnum(EnrollmentStatus) |
| reason | 8 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |

Exports: `UpdateEnrollmentStatusDto` (4).

### edutrack_be/src/modules/classes/dto/update-exam.dto.ts

[edutrack_be/src/modules/classes/dto/update-exam.dto.ts](../src/modules/classes/dto/update-exam.dto.ts) — 5 dòng.

Dependencies: `@nestjs/mapped-types`, `./create-exam.dto`.

**UpdateExamDto** (dòng 4)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `UpdateExamDto` (4).

### edutrack_be/src/modules/classes/dto/update-temporary-schedule.dto.ts

[edutrack_be/src/modules/classes/dto/update-temporary-schedule.dto.ts](../src/modules/classes/dto/update-temporary-schedule.dto.ts) — 46 dòng.

Dependencies: `class-validator`, `../../school-management/enums`.

**UpdateTemporaryScheduleDto** (dòng 13)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| action | 14 | ScheduleOverrideAction | @IsEnum(ScheduleOverrideAction) |
| originalDate | 17 | string (optional) | @IsOptional() @IsDateString() |
| originalStartTime | 21 | string (optional) | @IsOptional() @Matches(timePattern) |
| originalEndTime | 25 | string (optional) | @IsOptional() @Matches(timePattern) |
| newDate | 29 | string (optional) | @IsOptional() @IsDateString() |
| startTime | 33 | string (optional) | @IsOptional() @Matches(timePattern) |
| endTime | 37 | string (optional) | @IsOptional() @Matches(timePattern) |
| reason | 41 | string (optional) | @IsOptional() @IsString() @MaxLength(300) |

Exports: `UpdateTemporaryScheduleDto` (13).

### edutrack_be/src/modules/classes/listeners/class-enrollment.listener.ts

[edutrack_be/src/modules/classes/listeners/class-enrollment.listener.ts](../src/modules/classes/listeners/class-enrollment.listener.ts) — 53 dòng.

Dependencies: `@nestjs/common`, `@nestjs/event-emitter`, `@nestjs/mongoose`, `mongoose`, `../../school-management/enums`, `../../school-management/schemas/class-enrollment.schema`.

**ClassEnrollmentListener** (dòng 11) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| handleStudentDeletedEvent | 18 | public handleStudentDeletedEvent(payload: { teacherId: string; studentId: string; }) | @OnEvent('student.deleted') |
| handleStudentDeactivatedEvent | 31 | public handleStudentDeactivatedEvent(payload: { teacherId: string; studentId: string; }) | @OnEvent('student.deactivated') |

Exports: `ClassEnrollmentListener` (11).

### edutrack_be/src/modules/cloudinary/cloudinary.module.ts

[edutrack_be/src/modules/cloudinary/cloudinary.module.ts](../src/modules/cloudinary/cloudinary.module.ts) — 9 dòng.

Dependencies: `@nestjs/common`, `./cloudinary.service`.

**CloudinaryModule** (dòng 4) @Module({ providers: [CloudinaryService], exports: [CloudinaryService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `CloudinaryModule` (4).

### edutrack_be/src/modules/cloudinary/cloudinary.service.ts

[edutrack_be/src/modules/cloudinary/cloudinary.service.ts](../src/modules/cloudinary/cloudinary.service.ts) — 276 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `crypto`.

**CloudinaryService** (dòng 41) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| uploadInvoiceImage | 45 | public uploadInvoiceImage(file: UploadImageFile, teacherId: string) |  |
| deleteInvoiceImage | 54 | public deleteInvoiceImage(publicId: string) |  |
| uploadStudentAvatar | 76 | public uploadStudentAvatar(file: UploadImageFile) |  |
| uploadTeacherAvatar | 84 | public uploadTeacherAvatar(file: UploadImageFile) |  |
| uploadTeacherMedia | 92 | public uploadTeacherMedia(file: UploadImageFile, teacherId: string) |  |
| uploadClassImage | 115 | public uploadClassImage(file: UploadImageFile) |  |
| uploadExamFile | 123 | public uploadExamFile(file: UploadImageFile) |  |
| uploadExamEvidenceImage | 131 | public uploadExamEvidenceImage(file: UploadImageFile) |  |
| uploadReceiptPdf | 139 | public uploadReceiptPdf(file: UploadImageFile) |  |
| uploadReceiptPaymentProof | 158 | public uploadReceiptPaymentProof(file: UploadImageFile) |  |
| uploadFile | 166 | private uploadFile(file: UploadImageFile, folder: string, resourceType: 'image' \| 'raw' \| 'video' \| 'auto' = 'image', options: CloudinaryUploadOptions = {}): Promise<CloudinaryUploadResponse> |  |
| ensureFileExtension | 240 | private ensureFileExtension(fileName: string, extension: string) |  |
| toSafeCloudinaryPublicId | 248 | private toSafeCloudinaryPublicId(fileName: string) |  |
| createSignature | 265 | private createSignature(params: Record<string, string>, apiSecret: string) |  |

Exports: `UploadImageFile` (10), `CloudinaryUploadResponse` (17), `CloudinaryService` (41).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 10
export type UploadImageFile = {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
  size: number;
};
// line 17
export type CloudinaryUploadResponse = {
  url: string;
  publicId: string;
  width?: number;
  height?: number;
};
// line 24
type CloudinaryUploadPayload = {
  secure_url?: string;
  public_id?: string;
  width?: number;
  height?: number;
  error?: {
    message?: string;
  };
};
// line 34
type CloudinaryUploadOptions = {
  timeoutMs?: number;
  publicId?: string;
  overwrite?: boolean;
  filenameOverride?: string;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 68: `fetch('https://api.cloudinary.com/v1_1/${cloudName}/image/destroy', { method: 'POST', body, signal: AbortSignal.timeout(30000) })`
- Dòng 214: `fetch('https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload', { method: 'POST', body: formData, ...(options.timeoutMs ? { signal: AbortSignal.timeout(options.timeoutMs) } : {}), })`

### edutrack_be/src/modules/dashboard/dashboard-revenue.ts

[edutrack_be/src/modules/dashboard/dashboard-revenue.ts](../src/modules/dashboard/dashboard-revenue.ts) — 300 dòng.

Dependencies: `mongoose`, `../school-management/enums`.

Functions: `normalizeMoney(field: string)` (dòng 35); `statsGroup(): PipelineStage.Group` (dòng 64); `revenueSource(teacherId: Types.ObjectId): PipelineStage[]` (dòng 97); `buildDashboardRevenuePipeline(teacherId: Types.ObjectId, period: DashboardRevenuePeriod): PipelineStage[]` (dòng 123); `buildDashboardChartPipeline(teacherId: Types.ObjectId, year: number \| null): PipelineStage[]` (dòng 204); `toDashboardChart(result: DashboardChartAggregate \| undefined, year: number \| null)` (dòng 246); `toDashboardRevenueSummary(result: DashboardRevenueAggregate \| undefined, year: number)` (dòng 270).

Exports: `DashboardRevenuePeriod` (15), `DashboardRevenueAggregate` (21), `DashboardChartAggregate` (30), `buildDashboardRevenuePipeline` (123), `buildDashboardChartPipeline` (204), `toDashboardChart` (246), `toDashboardRevenueSummary` (270).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 4
type RevenueStats = {
  issuedAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  paidReceiptCount: number;
  pendingReceiptCount: number;
  receiptCount: number;
};
// line 13
type MonthlyTotal = { _id: number; amount: number };
// line 15
export type DashboardRevenuePeriod = {
  year: number;
  monthStartUtc: Date;
  nextMonthStartUtc: Date;
};
// line 21
export type DashboardRevenueAggregate = {
  overall: RevenueStats[];
  currentMonth: RevenueStats[];
  monthlyIssued: MonthlyTotal[];
  monthlyCollected: MonthlyTotal[];
  collectedThisMonth: { amount: number }[];
  availableYears?: { _id: number }[];
};
// line 30
export type DashboardChartAggregate = {
  issued: MonthlyTotal[];
  collected: MonthlyTotal[];
};
```

### edutrack_be/src/modules/dashboard/dashboard.controller.ts

[edutrack_be/src/modules/dashboard/dashboard.controller.ts](../src/modules/dashboard/dashboard.controller.ts) — 26 dòng.

Dependencies: `@nestjs/common`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `./dashboard.service`, `./dto/query-dashboard-revenue.dto`.

**DashboardController** (dòng 8) @Controller('dashboard') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getOverview | 13 | public getOverview(@CurrentUser() user: JwtUser) | @Get('overview') |
| getRevenue | 18 | public getRevenue(@CurrentUser() user: JwtUser, @Query() query: QueryDashboardRevenueDto) | @Get('revenue') |

Exports: `DashboardController` (8).

### edutrack_be/src/modules/dashboard/dashboard.module.ts

[edutrack_be/src/modules/dashboard/dashboard.module.ts](../src/modules/dashboard/dashboard.module.ts) — 13 dòng.

Dependencies: `@nestjs/common`, `../school-management/school-management.module`, `../schedules/schedules.module`, `./dashboard.controller`, `./dashboard.service`.

**DashboardModule** (dòng 7) @Module({ imports: [SchoolManagementModule, SchedulesModule], controllers: [DashboardController], providers: [DashboardService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `DashboardModule` (7).

### edutrack_be/src/modules/dashboard/dashboard.service.spec.ts

[edutrack_be/src/modules/dashboard/dashboard.service.spec.ts](../src/modules/dashboard/dashboard.service.spec.ts) — 165 dòng.

Dependencies: `reflect-metadata`, `@nestjs/common`, `class-transformer`, `class-validator`, `./dto/query-dashboard-revenue.dto`, `mongoose`, `./dashboard.service`, `../school-management/enums`.

Functions: `fixture()` (dòng 14).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 57: Dashboard summary data loading
- Dòng 58: uses a teacher-scoped aggregation and only fetches at most eight pending receipts
- Dòng 104: rejects invalid teacher IDs before querying data
- Dòng 113: loads chart %s with tenant scope without loading calendar or pending receipts
- Dòng 136: rejects year %s without querying
- Dòng 147: validates chart query %s
- Dòng 156: rejects malformed chart query %s

### edutrack_be/src/modules/dashboard/dashboard.service.ts

[edutrack_be/src/modules/dashboard/dashboard.service.ts](../src/modules/dashboard/dashboard.service.ts) — 384 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `mongoose`, `../school-management/enums`, `../school-management/schemas`, `../schedules/schedules.service`, `./dashboard-revenue`, `./dto/query-dashboard-revenue.dto`.

**DashboardService** (dòng 71) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getOverview | 85 | public getOverview(teacherIdStr: string) |  |
| getRevenue | 183 | public getRevenue(teacherIdStr: string, query: QueryDashboardRevenueDto = {}) |  |
| toTodayLesson | 203 | private toTodayLesson(event: TeacherScheduleEventResponse, currentMinutes: number) |  |
| resolveLessonTitle | 215 | private resolveLessonTitle(event: TeacherScheduleEventResponse) |  |
| resolveLessonStatus | 219 | private resolveLessonStatus(event: TeacherScheduleEventResponse, currentMinutes: number) |  |
| resolveScheduleTypeLabel | 241 | private resolveScheduleTypeLabel(type: TeacherScheduleEventResponse['type']) |  |
| resolveReceiptPaidAmount | 265 | private resolveReceiptPaidAmount(receipt: RevenueReceipt) |  |
| toPendingPaymentItem | 275 | private toPendingPaymentItem(receipt: PendingReceipt) |  |
| getReceiptClassNames | 303 | private getReceiptClassNames(receipt: PendingReceipt) |  |
| getReceiptClassColor | 312 | private getReceiptClassColor(receipt: PendingReceipt) |  |
| uniqueNonEmpty | 319 | private uniqueNonEmpty(values: unknown[]) |  |
| getVietnamNowContext | 334 | private getVietnamNowContext(now = new Date()) |  |
| parseTimeToMinutes | 354 | private parseTimeToMinutes(time?: string) |  |
| resolveMoney | 368 | private resolveMoney(value?: number) |  |
| toObjectId | 376 | private toObjectId(value: string, fieldName: string) |  |

Exports: `DashboardService` (71).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 37
type RevenueReceipt = {
  _id: Types.ObjectId;
  issuedAt?: Date;
  paidAmount?: number;
  paidAt?: Date;
  paymentStatus: PaymentStatus;
  totalAmount?: number;
};
// line 46
type ReceiptClassSnapshotLite = {
  classId?: Types.ObjectId;
  className?: string;
  colorHex?: string;
};
// line 52
type PendingReceipt = RevenueReceipt & {
  classId?: Types.ObjectId;
  classSnapshot?: ReceiptClassSnapshotLite;
  classSnapshots?: ReceiptClassSnapshotLite[];
  dueDate?: Date;
  lessonCount?: number;
  periodEnd?: Date;
  periodStart?: Date;
  pdfStatus?: ReceiptPdfStatus;
  receiptNumber?: string;
  studentId?: Types.ObjectId;
  studentSnapshot?: {
    fullName?: string;
    parentName?: string;
    parentPhone?: string;
    studentCode?: string;
  };
};
```

### edutrack_be/src/modules/dashboard/dto/query-dashboard-revenue.dto.ts

[edutrack_be/src/modules/dashboard/dto/query-dashboard-revenue.dto.ts](../src/modules/dashboard/dto/query-dashboard-revenue.dto.ts) — 11 dòng.

Dependencies: `class-validator`.

**QueryDashboardRevenueDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| year | 4 | string (optional) | @IsOptional() @IsString() @Matches(/^(all\|[1-9]\d{3})$/, { message: 'Năm phải là số có 4 chữ số hoặc all.', }) |

Exports: `QueryDashboardRevenueDto` (3).

### edutrack_be/src/modules/invoice-template/constants/default-invoice-template.ts

[edutrack_be/src/modules/invoice-template/constants/default-invoice-template.ts](../src/modules/invoice-template/constants/default-invoice-template.ts) — 36 dòng.

Dependencies: `../schemas/invoice-template.schema`, `./system-invoice-v2`.

Exports: `SYSTEM_INVOICE_TEMPLATE_ID` (7), `SYSTEM_INVOICE_TEMPLATE_VERSION` (8), `SYSTEM_INVOICE_TEMPLATE_HTML` (9), `SYSTEM_INVOICE_TEMPLATE_CSS` (10), `SYSTEM_INVOICE_TEMPLATE_EDITOR_DATA` (11), `SYSTEM_INVOICE_TEMPLATE` (23).

### edutrack_be/src/modules/invoice-template/constants/invoice-fields.ts

[edutrack_be/src/modules/invoice-template/constants/invoice-fields.ts](../src/modules/invoice-template/constants/invoice-fields.ts) — 124 dòng.

Exports: `InvoiceFieldFormatter` (1), `InvoiceDynamicField` (3), `INVOICE_DYNAMIC_FIELDS` (11), `INVOICE_DYNAMIC_FIELD_MAP` (120).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export type InvoiceFieldFormatter = 'date' | 'money';
// line 3
export type InvoiceDynamicField = {
  key: string;
  label: string;
  category: 'BASIC' | 'STUDENT' | 'CLASS' | 'TUITION' | 'TEACHER' | 'INVOICE';
  previewValue: string;
  formatter?: InvoiceFieldFormatter;
};
```

### edutrack_be/src/modules/invoice-template/constants/invoice-regions.ts

[edutrack_be/src/modules/invoice-template/constants/invoice-regions.ts](../src/modules/invoice-template/constants/invoice-regions.ts) — 58 dòng.

Functions: `invoiceRegionPlaceholder(key: InvoiceRegionKey)` (dòng 21).

Exports: `INVOICE_REGIONS` (1), `InvoiceRegionKey` (16), `INVOICE_REGION_KEYS` (17), `invoiceRegionPlaceholder` (21), `INVOICE_REGION_CSS` (54).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 16
export type InvoiceRegionKey = (typeof INVOICE_REGIONS)[number]['key'];
```

### edutrack_be/src/modules/invoice-template/constants/legacy-invoice-template.ts

[edutrack_be/src/modules/invoice-template/constants/legacy-invoice-template.ts](../src/modules/invoice-template/constants/legacy-invoice-template.ts) — 181 dòng.

Dependencies: `../schemas/invoice-template.schema`.

Exports: `SYSTEM_INVOICE_TEMPLATE_ID` (6), `SYSTEM_INVOICE_TEMPLATE_VERSION` (7), `SYSTEM_INVOICE_TEMPLATE_HTML` (9), `SYSTEM_INVOICE_TEMPLATE_CSS` (71), `SYSTEM_INVOICE_TEMPLATE_EDITOR_DATA` (154), `SYSTEM_INVOICE_TEMPLATE` (168).

### edutrack_be/src/modules/invoice-template/constants/preview-receipt.ts

[edutrack_be/src/modules/invoice-template/constants/preview-receipt.ts](../src/modules/invoice-template/constants/preview-receipt.ts) — 56 dòng.

Exports: `PREVIEW_RECEIPT` (1).

### edutrack_be/src/modules/invoice-template/constants/system-invoice-v2.ts

[edutrack_be/src/modules/invoice-template/constants/system-invoice-v2.ts](../src/modules/invoice-template/constants/system-invoice-v2.ts) — 32 dòng.

Dependencies: `../../receipts/receipt-template.layout`, `../../receipts/receipt-template.styles`, `./invoice-regions`.

Exports: `SYSTEM_V2_HTML` (8), `SYSTEM_V2_CSS` (28).

### edutrack_be/src/modules/invoice-template/dto/create-invoice-template.dto.ts

[edutrack_be/src/modules/invoice-template/dto/create-invoice-template.dto.ts](../src/modules/invoice-template/dto/create-invoice-template.dto.ts) — 43 dòng.

Dependencies: `class-transformer`, `class-validator`.

**CreateInvoiceTemplateDto** (dòng 11)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| name | 12 | string | @IsString() @MaxLength(120) |
| basedOnVersion | 16 | string (optional) | @IsOptional() @IsString() @MaxLength(80) |
| editorData | 21 | Record<string, unknown> | @IsObject() |
| html | 24 | string | @IsString() @MaxLength(700000) |
| css | 28 | string (optional) | @IsOptional() @IsString() @MaxLength(300000) |
| thumbnailUrl | 33 | string (optional) | @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(500) |
| isDefault | 38 | boolean (optional) | @IsOptional() @Type(() => Boolean) @IsBoolean() |

Exports: `CreateInvoiceTemplateDto` (11).

### edutrack_be/src/modules/invoice-template/dto/duplicate-invoice-template.dto.ts

[edutrack_be/src/modules/invoice-template/dto/duplicate-invoice-template.dto.ts](../src/modules/invoice-template/dto/duplicate-invoice-template.dto.ts) — 15 dòng.

Dependencies: `class-transformer`, `class-validator`.

**DuplicateInvoiceTemplateDto** (dòng 4)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| name | 5 | string (optional) | @IsOptional() @IsString() @MaxLength(120) |
| isDefault | 10 | boolean (optional) | @IsOptional() @Type(() => Boolean) @IsBoolean() |

Exports: `DuplicateInvoiceTemplateDto` (4).

### edutrack_be/src/modules/invoice-template/dto/preview-invoice-template.dto.ts

[edutrack_be/src/modules/invoice-template/dto/preview-invoice-template.dto.ts](../src/modules/invoice-template/dto/preview-invoice-template.dto.ts) — 12 dòng.

Dependencies: `class-validator`.

**PreviewInvoiceTemplateDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| html | 4 | string | @IsString() @MaxLength(700000) |
| css | 8 | string | @IsString() @MaxLength(300000) |

Exports: `PreviewInvoiceTemplateDto` (3).

### edutrack_be/src/modules/invoice-template/dto/query-invoice-images.dto.ts

[edutrack_be/src/modules/invoice-template/dto/query-invoice-images.dto.ts](../src/modules/invoice-template/dto/query-invoice-images.dto.ts) — 8 dòng.

Dependencies: `class-validator`.

**QueryInvoiceImagesDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| before | 4 | string (optional) | @IsOptional() @IsMongoId() |

Exports: `QueryInvoiceImagesDto` (3).

### edutrack_be/src/modules/invoice-template/dto/update-invoice-template.dto.ts

[edutrack_be/src/modules/invoice-template/dto/update-invoice-template.dto.ts](../src/modules/invoice-template/dto/update-invoice-template.dto.ts) — 7 dòng.

Dependencies: `@nestjs/mapped-types`, `./create-invoice-template.dto`.

**UpdateInvoiceTemplateDto** (dòng 4)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `UpdateInvoiceTemplateDto` (4).

### edutrack_be/src/modules/invoice-template/invoice-images.controller.ts

[edutrack_be/src/modules/invoice-template/invoice-images.controller.ts](../src/modules/invoice-template/invoice-images.controller.ts) — 48 dòng.

Dependencies: `@nestjs/common`, `@nestjs/platform-express`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `../cloudinary/cloudinary.service`, `./dto/query-invoice-images.dto`, `./invoice-images.service`.

**InvoiceImagesController** (dòng 23) @Controller('invoice-images') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| list | 28 | public list(@CurrentUser() user: JwtUser, @Query() query: QueryInvoiceImagesDto) | @Get() |
| upload | 33 | public upload(@CurrentUser() user: JwtUser, @UploadedFile() file?: UploadImageFile) | @Post() @UseInterceptors( FileInterceptor('file', { limits: { fileSize: INVOICE_IMAGE_MAX_SIZE, files: 1 }, }), ) |
| archive | 43 | public archive(@CurrentUser() user: JwtUser, @Param('imageId') imageId: string) | @Delete(':imageId') |

Exports: `InvoiceImagesController` (23).

### edutrack_be/src/modules/invoice-template/invoice-images.service.spec.ts

[edutrack_be/src/modules/invoice-template/invoice-images.service.spec.ts](../src/modules/invoice-template/invoice-images.service.spec.ts) — 180 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./invoice-images.service`, `../cloudinary/cloudinary.service`, `./schemas/invoice-image.schema`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 31: invoice image library
- Dòng 59: uploads bytes to Cloudinary and persists only URL and metadata with JWT ownership
- Dòng 78: rejects missing, oversize, SVG and forged MIME images before upload
- Dòng 100: does not persist on Cloudinary failure and removes a new asset if the DB write fails
- Dòng 111: paginates only active images owned by the teacher
- Dòng 127: archives only owned images without deleting URLs referenced by old templates
- Dòng 148: validates image references in both HTML and ProjectJSON, including archived owned images

### edutrack_be/src/modules/invoice-template/invoice-images.service.ts

[edutrack_be/src/modules/invoice-template/invoice-images.service.ts](../src/modules/invoice-template/invoice-images.service.ts) — 174 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `mongoose`, `cheerio`, `../cloudinary/cloudinary.service`, `./schemas/invoice-image.schema`.

**InvoiceImagesService** (dòng 23) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 25 |  |  |
| list | 32 | public list(teacherId: string, before?: string) |  |
| upload | 49 | public upload(teacherId: string, file?: UploadImageFile) |  |
| archive | 99 | public archive(teacherId: string, imageId: string) |  |
| assertReferences | 118 | public assertReferences(teacherId: string, html: string, project: Record<string, unknown>) |  |
| response | 163 |  |  |

Exports: `INVOICE_IMAGE_MAX_SIZE` (21), `InvoiceImagesService` (23).

### edutrack_be/src/modules/invoice-template/invoice-template.controller.spec.ts

[edutrack_be/src/modules/invoice-template/invoice-template.controller.spec.ts](../src/modules/invoice-template/invoice-template.controller.spec.ts) — 118 dòng.

Dependencies: `@nestjs/common`, `@nestjs/testing`, `supertest`, `supertest/types`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `../receipts/receipt-template.service`, `../users/schemas/user.schema`, `./constants/invoice-regions`, `./invoice-template.controller`, `./invoice-template.service`.

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 65: `request(app.getHttpServer())`
- Dòng 80: `request(app.getHttpServer())`
- Dòng 92: `request(app.getHttpServer())`
- Dòng 103: `request(app.getHttpServer())`
- Dòng 112: `request(app.getHttpServer())`

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 23: invoice template HTTP routes
- Dòng 64: routes regions to the registry, not the template ID handler
- Dòng 78: keeps the default route separate from template IDs
- Dòng 89: still passes template IDs and the authenticated owner to the service
- Dòng 100: passes deletion through with the authenticated owner
- Dòng 111: requires authentication for the region registry

### edutrack_be/src/modules/invoice-template/invoice-template.controller.ts

[edutrack_be/src/modules/invoice-template/invoice-template.controller.ts](../src/modules/invoice-template/invoice-template.controller.ts) — 112 dòng.

Dependencies: `@nestjs/common`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `./dto/create-invoice-template.dto`, `./dto/duplicate-invoice-template.dto`, `./dto/update-invoice-template.dto`, `./invoice-template.service`, `./constants/invoice-regions`, `../receipts/receipt-template.service`, `./dto/preview-invoice-template.dto`, `./constants/preview-receipt`, `./utils/template-renderer`.

**InvoiceTemplateController** (dòng 31) @Controller('invoice-templates') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getDefaultTemplate | 39 | public getDefaultTemplate(@CurrentUser() user: JwtUser) | @Get('default') |
| regions | 44 | public regions() | @Get('regions') |
| preview | 55 | public preview(@Body() dto: PreviewInvoiceTemplateDto) | @Post('preview') |
| findAll | 69 | public findAll(@CurrentUser() user: JwtUser) | @Get() |
| create | 74 | public create(@CurrentUser() user: JwtUser, @Body() dto: CreateInvoiceTemplateDto) | @Post() |
| resetDefaultTemplate | 79 | public resetDefaultTemplate(@CurrentUser() user: JwtUser) | @Post('reset-default') |
| findOne | 84 | public findOne(@CurrentUser() user: JwtUser, @Param('id') id: string) | @Get(':id') |
| update | 89 | public update(@CurrentUser() user: JwtUser, @Param('id') id: string, @Body() dto: UpdateInvoiceTemplateDto) | @Patch(':id') |
| remove | 98 | public remove(@CurrentUser() user: JwtUser, @Param('id') id: string) | @Delete(':id') |
| duplicate | 103 | public duplicate(@CurrentUser() user: JwtUser, @Param('id') id: string, @Body() dto: DuplicateInvoiceTemplateDto = {}) | @Post(':id/duplicate') |

Exports: `InvoiceTemplateController` (31).

### edutrack_be/src/modules/invoice-template/invoice-template.module.ts

[edutrack_be/src/modules/invoice-template/invoice-template.module.ts](../src/modules/invoice-template/invoice-template.module.ts) — 35 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `../cloudinary/cloudinary.module`, `./invoice-images.controller`, `./invoice-images.service`, `./schemas/invoice-image.schema`, `../receipts/receipt-template.service`, `./invoice-template.controller`, `./invoice-template.service`, `./schemas/invoice-template.schema`.

**InvoiceTemplateModule** (dòng 18) @Module({ imports: [ CloudinaryModule, MongooseModule.forFeature([ { name: InvoiceTemplate.name, schema: InvoiceTemplateSchema }, { name: InvoiceImage.name, schema: InvoiceImageSchema }, ]), ], controllers: [InvoiceTemplateController, InvoiceImagesController], providers: [ InvoiceTemplateService, InvoiceImagesService, ReceiptTemplateService, ], exports: [InvoiceTemplateService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `InvoiceTemplateModule` (18).

### edutrack_be/src/modules/invoice-template/invoice-template.service.spec.ts

[edutrack_be/src/modules/invoice-template/invoice-template.service.spec.ts](../src/modules/invoice-template/invoice-template.service.spec.ts) — 142 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./invoice-template.service`, `./invoice-images.service`, `./schemas/invoice-template.schema`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 19: invoice template saved versions
- Dòng 51: creates a new saved version without replacing the previous template
- Dòng 75: overwrites only the selected owned template and keeps its version number
- Dòng 93: lists active teacher copies newest first without prioritizing the default
- Dòng 108: cannot overwrite the system template or a template owned by another teacher
- Dòng 120: archives an owned custom template instead of deleting its history
- Dòng 132: does not allow system templates to be removed

### edutrack_be/src/modules/invoice-template/invoice-template.service.ts

[edutrack_be/src/modules/invoice-template/invoice-template.service.ts](../src/modules/invoice-template/invoice-template.service.ts) — 471 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `mongoose`, `./constants/legacy-invoice-template`, `./invoice-images.service`, `./constants/default-invoice-template`, `./dto/create-invoice-template.dto`, `./dto/duplicate-invoice-template.dto`, `./dto/update-invoice-template.dto`, `./schemas/invoice-template.schema`, `./utils/sanitize-template`.

**InvoiceTemplateService** (dòng 58) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getDefaultTemplate | 66 | public getDefaultTemplate(teacherIdStr: string) |  |
| findAll | 81 | public findAll(teacherIdStr: string) |  |
| findOne | 99 | public findOne(teacherIdStr: string, templateId: string) |  |
| create | 114 | public create(teacherIdStr: string, dto: CreateInvoiceTemplateDto) |  |
| update | 154 | public update(teacherIdStr: string, templateId: string, dto: UpdateInvoiceTemplateDto) |  |
| duplicate | 218 | public duplicate(teacherIdStr: string, templateId: string, dto: DuplicateInvoiceTemplateDto = {}) |  |
| remove | 264 | public remove(teacherIdStr: string, templateId: string) |  |
| resetDefaultTemplate | 283 | public resetDefaultTemplate(teacherIdStr: string) |  |
| resolveTemplateSource | 306 | private resolveTemplateSource(teacherIdStr: string, templateId: string): Promise<InvoiceTemplateSource> |  |
| findCustomTemplateForTeacherOrThrow | 330 | private findCustomTemplateForTeacherOrThrow(teacherIdStr: string, templateIdStr: string) |  |
| hasActiveDefaultTemplate | 352 | private hasActiveDefaultTemplate(teacherId: Types.ObjectId) |  |
| nextVersion | 365 | private nextVersion(teacherId: Types.ObjectId) |  |
| unsetDefaultTemplates | 374 | private unsetDefaultTemplates(teacherId: Types.ObjectId, exceptTemplateId?: Types.ObjectId) |  |
| cleanHtml | 394 | private cleanHtml(html: string) |  |
| cleanName | 406 | private cleanName(name: string) |  |
| systemResponse | 416 | private systemResponse(): InvoiceTemplateResponse |  |
| toTemplateResponse | 423 |  |  |
| isSystemTemplateId | 443 | private isSystemTemplateId(templateId: string) |  |
| isLegacyTemplateId | 450 | private isLegacyTemplateId(id: string) |  |
| toObjectId | 454 | private toObjectId(value: string, fieldName: string) |  |
| isDuplicateKeyError | 462 | private isDuplicateKeyError(error: unknown) |  |

Exports: `InvoiceTemplateResponse` (31), `InvoiceTemplateService` (58).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 31
export type InvoiceTemplateResponse = {
  id: string;
  teacherId?: string;
  name: string;
  type: InvoiceTemplateType;
  version: number;
  basedOnVersion: string;
  editorData: Record<string, unknown>;
  html: string;
  css: string;
  thumbnailUrl?: string;
  isDefault: boolean;
  status: InvoiceTemplateStatus;
  readonly: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};
// line 49
type InvoiceTemplateSource = {
  name: string;
  basedOnVersion: string;
  editorData: Record<string, unknown>;
  html: string;
  css: string;
  thumbnailUrl?: string;
};
```

### edutrack_be/src/modules/invoice-template/schemas/invoice-image.schema.ts

[edutrack_be/src/modules/invoice-template/schemas/invoice-image.schema.ts](../src/modules/invoice-template/schemas/invoice-image.schema.ts) — 40 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`.

**InvoiceImage** (dòng 5) @Schema({ collection: 'invoice_images', timestamps: true, versionKey: false })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 7 | Types.ObjectId | @Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name, required: true }) |
| name | 10 | string | @Prop({ required: true, maxlength: 180 }) |
| url | 13 | string | @Prop({ required: true }) |
| publicId | 16 | string | @Prop({ required: true, unique: true }) |
| mimeType | 19 | string | @Prop({ required: true, enum: ['image/png', 'image/jpeg', 'image/webp'] }) |
| size | 22 | number | @Prop({ required: true, min: 1 }) |
| width | 25 | number (optional) | @Prop({ min: 1 }) |
| height | 28 | number (optional) | @Prop({ min: 1 }) |
| archivedAt | 31 | Date \| null | @Prop({ type: Date, default: null }) |
| createdAt | 34 | Date |  |

Exports: `InvoiceImage` (5), `InvoiceImageDocument` (37), `InvoiceImageSchema` (38).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 37
export type InvoiceImageDocument = HydratedDocument<InvoiceImage>;
```

Indexes:

- Dòng 39: `InvoiceImageSchema.index({ teacherId: 1, archivedAt: 1, _id: -1 })`

### edutrack_be/src/modules/invoice-template/schemas/invoice-template.schema.ts

[edutrack_be/src/modules/invoice-template/schemas/invoice-template.schema.ts](../src/modules/invoice-template/schemas/invoice-template.schema.ts) — 88 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`.

**InvoiceTemplate** (dòng 15) @Schema({ collection: 'invoice_templates', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 21 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, index: true, }) |
| name | 28 | string | @Prop({ required: true, trim: true, maxlength: 120 }) |
| type | 31 | InvoiceTemplateType | @Prop({ enum: InvoiceTemplateType, required: true, index: true, }) |
| version | 38 | number | @Prop({ default: 1, min: 1 }) |
| basedOnVersion | 41 | string | @Prop({ required: true, trim: true, maxlength: 80 }) |
| editorData | 44 | Record<string, unknown> | @Prop({ type: mongoose.Schema.Types.Mixed, required: true }) |
| html | 47 | string | @Prop({ required: true }) |
| css | 50 | string | @Prop({ default: '' }) |
| thumbnailUrl | 53 | string (optional) | @Prop({ trim: true, maxlength: 500 }) |
| isDefault | 56 | boolean | @Prop({ default: false, index: true }) |
| status | 59 | InvoiceTemplateStatus | @Prop({ enum: InvoiceTemplateStatus, default: InvoiceTemplateStatus.Active, index: true, }) |
| createdAt | 66 | Date (optional) |  |
| updatedAt | 68 | Date (optional) |  |

Exports: `InvoiceTemplateType` (5), `InvoiceTemplateStatus` (10), `InvoiceTemplate` (15), `InvoiceTemplateDocument` (71), `InvoiceTemplateSchema` (72).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 5
export enum InvoiceTemplateType {
  System = 'SYSTEM',
  Custom = 'CUSTOM',
}
// line 10
export enum InvoiceTemplateStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
}
// line 71
export type InvoiceTemplateDocument = HydratedDocument<InvoiceTemplate>;
```

Indexes:

- Dòng 75: `InvoiceTemplateSchema.index({ type: 1, basedOnVersion: 1, status: 1 })`
- Dòng 76: `InvoiceTemplateSchema.index({ teacherId: 1, status: 1, updatedAt: -1 })`
- Dòng 77: `InvoiceTemplateSchema.index( { teacherId: 1, isDefault: 1, status: 1 }, { unique: true, partialFilterExpression: { teacherId: { $exists: true }, isDefault: true, status: InvoiceTemplateStatus.Active, }, }, )`

### edutrack_be/src/modules/invoice-template/utils/region-renderer.spec.ts

[edutrack_be/src/modules/invoice-template/utils/region-renderer.spec.ts](../src/modules/invoice-template/utils/region-renderer.spec.ts) — 79 dòng.

Dependencies: `@nestjs/common`, `cheerio`, `../../receipts/receipt-template.service`, `../constants/preview-receipt`, `../constants/system-invoice-v2`, `../constants/invoice-regions`, `./sanitize-template`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 9: receipt layout with dynamic regions
- Dòng 12: ships the actual receipt layout with symbols instead of hardcoded student/payment data
- Dòng 31: resolves sections through the existing receipt renderer and retains custom static elements
- Dòng 58: renders varying lesson counts without retaining placeholder height and rejects unknown/nested regions

### edutrack_be/src/modules/invoice-template/utils/region-renderer.ts

[edutrack_be/src/modules/invoice-template/utils/region-renderer.ts](../src/modules/invoice-template/utils/region-renderer.ts) — 27 dòng.

Dependencies: `cheerio`, `../constants/invoice-regions`, `./sanitize-template`.

Functions: `renderRegionTemplate(html: string, css: string, fragments: Record<InvoiceRegionKey, string>)` (dòng 10).

Exports: `renderRegionTemplate` (10).

### edutrack_be/src/modules/invoice-template/utils/sanitize-template.spec.ts

[edutrack_be/src/modules/invoice-template/utils/sanitize-template.spec.ts](../src/modules/invoice-template/utils/sanitize-template.spec.ts) — 102 dòng.

Dependencies: `@nestjs/common`, `./sanitize-template`, `./template-renderer`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 9: invoice template sanitization
- Dòng 10: preserves GrapesJS component selectors and text formatting on save
- Dòng 27: removes unsafe html, event handlers, and javascript URLs
- Dòng 46: preserves serialized no-wrap and overflow rules used by receipt headings
- Dòng 57: keeps safe print css and drops dangerous declarations
- Dòng 70: rejects unknown dynamic fields
- Dòng 79: invoice template renderer
- Dòng 80: resolves whitelisted dynamic fields and removes field metadata
- Dòng 93: uses formatter-aware preview values when data is missing

### edutrack_be/src/modules/invoice-template/utils/sanitize-template.ts

[edutrack_be/src/modules/invoice-template/utils/sanitize-template.ts](../src/modules/invoice-template/utils/sanitize-template.ts) — 409 dòng.

Dependencies: `@nestjs/common`, `../constants/invoice-fields`, `cheerio`, `../constants/invoice-regions`.

Functions: `sanitizeTemplateHtml(html: string)` (dòng 160); `sanitizeTemplateCss(css = '')` (dòng 172); `findDynamicFieldKeys(html: string)` (dòng 194); `assertWhitelistedDynamicFields(html: string)` (dòng 205); `stripForbiddenBlocks(html: string)` (dòng 229); `sanitizeTag(tag: string)` (dòng 237); `sanitizeAttributes(tagName: string, attributes: string)` (dòng 261); `sanitizeAttributeValue(attributeName: string, value: string)` (dòng 293); `sanitizeCssDeclarationBlock(css: string)` (dòng 338); `sanitizeCssDeclaration(declaration: string)` (dòng 346); `sanitizeCssSelector(selector: string)` (dòng 367); `isDangerousCssValue(value: string)` (dòng 388); `isSafeUrl(value: string)` (dòng 396); `escapeAttribute(value: string)` (dòng 402).

Exports: `sanitizeTemplateHtml` (160), `sanitizeTemplateCss` (172), `findDynamicFieldKeys` (194), `assertWhitelistedDynamicFields` (205).

### edutrack_be/src/modules/invoice-template/utils/template-renderer.ts

[edutrack_be/src/modules/invoice-template/utils/template-renderer.ts](../src/modules/invoice-template/utils/template-renderer.ts) — 180 dòng.

Dependencies: `@nestjs/common`, `../constants/invoice-fields`, `./sanitize-template`.

Functions: `renderInvoiceTemplateHtml(html: string, context: InvoiceTemplateRenderContext, options: { previewFallback?: boolean } = {})` (dòng 24); `buildMockInvoiceRenderContext(): InvoiceTemplateRenderContext` (dòng 65); `resolveDynamicFieldValue(fieldKey: string, context: InvoiceTemplateRenderContext)` (dòng 97); `formatDynamicFieldValue(value: unknown, field: InvoiceDynamicField, previewFallback: boolean)` (dòng 116); `escapeHtml(value: string)` (dòng 172).

Exports: `InvoiceTemplateRenderContext` (11), `renderInvoiceTemplateHtml` (24), `buildMockInvoiceRenderContext` (65).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 11
export type InvoiceTemplateRenderContext = {
  student?: Record<string, unknown>;
  class?: Record<string, unknown>;
  tuition?: Record<string, unknown>;
  teacher?: Record<string, unknown>;
  invoice?: Record<string, unknown>;
};
```

### edutrack_be/src/modules/mail/listeners/mail.listener.ts

[edutrack_be/src/modules/mail/listeners/mail.listener.ts](../src/modules/mail/listeners/mail.listener.ts) — 35 dòng.

Dependencies: `@nestjs/common`, `@nestjs/event-emitter`, `../mail.service`.

**MailListener** (dòng 5) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| handleUserRegisteredEvent | 9 | public handleUserRegisteredEvent(payload: { email: string; otp: string; fullName: string; }) | @OnEvent('auth.user_registered', { async: true }) |
| handleForgotPasswordRequestedEvent | 22 | public handleForgotPasswordRequestedEvent(payload: { email: string; otp: string; fullName: string; }) | @OnEvent('auth.forgot_password_requested', { async: true }) |

Exports: `MailListener` (5).

### edutrack_be/src/modules/mail/mail.module.ts

[edutrack_be/src/modules/mail/mail.module.ts](../src/modules/mail/mail.module.ts) — 10 dòng.

Dependencies: `@nestjs/common`, `./mail.service`, `./listeners/mail.listener`.

**MailModule** (dòng 5) @Module({ providers: [MailService, MailListener], exports: [MailService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `MailModule` (5).

### edutrack_be/src/modules/mail/mail.service.ts

[edutrack_be/src/modules/mail/mail.service.ts](../src/modules/mail/mail.service.ts) — 160 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `nodemailer`.

**MailService** (dòng 9) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 11 |  |  |
| transporter | 12 | Transporter (optional) |  |
| sendVerificationOtp | 16 | public sendVerificationOtp(email: string, otp: string, fullName: string) |  |
| sendPasswordResetOtp | 50 | public sendPasswordResetOtp(email: string, otp: string, fullName: string) |  |
| sendEmailCore | 84 | private sendEmailCore(to: string, subject: string, html: string, text: string) |  |
| getTransporter | 122 | private getTransporter() |  |
| escapeHtml | 151 | private escapeHtml(value: string) |  |

Exports: `MailService` (9).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 93: `fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', }, body: JSON.stringify({ to, subject, html, text }), })`

### edutrack_be/src/modules/push/push.controller.spec.ts

[edutrack_be/src/modules/push/push.controller.spec.ts](../src/modules/push/push.controller.spec.ts) — 271 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/event-emitter`, `@nestjs/testing`, `jsonwebtoken`, `node:http`, `supertest`, `web-push`, `../auth/strategies/jwt.strategy`, `../users/users.service`, `./push.controller`, `./push.service`.

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 103: `request(server)`
- Dòng 106: `request(server)`
- Dòng 110: `request(server)`
- Dòng 114: `request(server)`
- Dòng 122: `request(server)`
- Dòng 140: `request(server)`
- Dòng 150: `request(server)`
- Dòng 155: `request(server)`
- Dòng 164: `request(server)`
- Dòng 187: `request(server)`
- Dòng 195: `request(server)`
- Dòng 210: `request(server)`
- Dòng 228: `request(server)`
- Dòng 237: `request(server)`

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 29: Push API with JWT, validation and real event wiring
- Dòng 102: rejects unauthenticated status, subscription, test, and delete calls
- Dòng 121: returns the runtime public key and own device count without private material
- Dòng 139: validates browser subscriptions and persists with identity taken from JWT
- Dòng 163: captures safe browser metadata and uses the hint for an iPad in desktop mode
- Dòng 186: returns only the authenticated account devices and strips endpoints and push keys
- Dòng 206: returns actual provider acceptance instead of fire-and-forget success
- Dòng 227: does not let another teacher test this device endpoint
- Dòng 236: scopes subscription deletion to JWT identity
- Dòng 248: resolves emitAsync with delivery counts for the scheduler
- Dòng 259: propagates listener database failures back to emitAsync callers

### edutrack_be/src/modules/push/push.controller.ts

[edutrack_be/src/modules/push/push.controller.ts](../src/modules/push/push.controller.ts) — 66 dòng.

Dependencies: `@nestjs/common`, `express`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `../users/dto/push-subscription.dto`, `../users/users.service`, `../users/types/push-device.type`, `../users/utils/push-device`, `./push.service`.

**PushController** (dòng 23) @Controller('users/me') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getStatus | 31 | public getStatus(@CurrentUser() user: JwtUser) | @Get('push-subscription/status') |
| subscribe | 36 | public subscribe(@CurrentUser() user: JwtUser, @Body() dto: PushSubscriptionDto, @Req() request: Request) | @Post('push-subscription') |
| test | 56 | public test(@CurrentUser() user: JwtUser, @Body() dto: PushEndpointDto) | @Post('push-subscription/test') |
| unsubscribe | 61 | public unsubscribe(@CurrentUser() user: JwtUser, @Body() dto: PushEndpointDto) | @Delete('push-subscription') |

Exports: `PushController` (23).

### edutrack_be/src/modules/push/push.module.ts

[edutrack_be/src/modules/push/push.module.ts](../src/modules/push/push.module.ts) — 13 dòng.

Dependencies: `@nestjs/common`, `./push.service`, `../users/users.module`, `./push.controller`.

**PushModule** (dòng 6) @Module({ imports: [UsersModule], controllers: [PushController], providers: [PushService], exports: [PushService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `PushModule` (6).

### edutrack_be/src/modules/push/push.service.spec.ts

[edutrack_be/src/modules/push/push.service.spec.ts](../src/modules/push/push.service.spec.ts) — 220 dòng.

Dependencies: `@nestjs/common`, `web-push`, `./push.service`.

Functions: `createService(env: Record<string, string \| undefined> = {})` (dòng 21).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 39: PushService
- Dòng 54: reads explicitly selected subscriptions and awaits provider acceptance
- Dòng 74: removes only expired subscriptions for status %s
- Dòng 94: retains subscriptions and reports retryable/diagnostic failure %s
- Dòng 109: reports partial success without losing the accepted delivery on cleanup failure
- Dòng 127: propagates database failures to the cron caller
- Dòng 135: returns zero accepted deliveries when no device is registered
- Dòng 145: deduplicates legacy subscriptions by endpoint
- Dòng 155: tests only the selected device owned by the authenticated user
- Dòng 171: disables delivery and exposes a safe diagnostic for missing keys
- Dòng 184: detects a mismatched VAPID pair without crashing startup or exposing private keys
- Dòng 195: rejects malformed subjects and strips surrounding whitespace from valid settings
- Dòng 208: does not send to arbitrary URLs persisted before DTO validation

### edutrack_be/src/modules/push/push.service.ts

[edutrack_be/src/modules/push/push.service.ts](../src/modules/push/push.service.ts) — 196 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/event-emitter`, `node:crypto`, `web-push`, `../users/dto/push-subscription.dto`, `../users/users.service`, `../users/utils/push-device`.

**PushService** (dòng 18) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 20 |  |  |
| configured | 21 |  |  |
| publicKey | 22 | string \| null |  |
| configurationError | 23 | string (optional) |  |
| getStatus | 66 | public getStatus(userId: string) |  |
| handleNotificationEvent | 81 | public handleNotificationEvent(data: { userId: string; payload: Record<string, unknown>; }): Promise<PushDeliveryResult> | @OnEvent('notification.push', { suppressErrors: false }) |
| sendTestNotification | 89 | public sendTestNotification(userId: string, endpoint: string) |  |
| sendNotification | 112 | public sendNotification(userId: string, payload: Record<string, unknown>, endpoint?: string): Promise<PushDeliveryResult> |  |
| getStatusCode | 184 | private getStatusCode(error: unknown): number \| undefined |  |

Exports: `PushDeliveryResult` (10), `PushService` (18).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 10
export type PushDeliveryResult = {
  configured: boolean;
  attempted: number;
  sent: number;
  failed: number;
  removed: number;
};
```

### edutrack_be/src/modules/receipts/dto/download-receipts.dto.ts

[edutrack_be/src/modules/receipts/dto/download-receipts.dto.ts](../src/modules/receipts/dto/download-receipts.dto.ts) — 15 dòng.

Dependencies: `class-validator`.

**DownloadReceiptsDto** (dòng 8)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| receiptIds | 9 | string[] | @IsArray({ message: 'Danh sách hóa đơn không hợp lệ.' }) @ArrayMinSize(1, { message: 'Vui lòng chọn ít nhất một hóa đơn.' }) @ArrayMaxSize(50, { message: 'Chỉ có thể tải tối đa 50 hóa đơn mỗi lần.' }) @IsMongoId({ each: true, message: 'Mã hóa đơn không hợp lệ.' }) |

Exports: `DownloadReceiptsDto` (8).

### edutrack_be/src/modules/receipts/dto/issue-receipt.dto.ts

[edutrack_be/src/modules/receipts/dto/issue-receipt.dto.ts](../src/modules/receipts/dto/issue-receipt.dto.ts) — 141 dòng.

Dependencies: `class-transformer`, `class-validator`.

**ReceiptExamRemarkDto** (dòng 18)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| examScoreId | 19 | string | @IsMongoId({ message: 'Mã điểm kiểm tra không hợp lệ.' }) |
| teacherRemark | 22 | string | @IsString() @MaxLength(500) |

**IssueReceiptDto** (dòng 27)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| templateId | 28 | string (optional) | @IsOptional() @IsString() @Matches(/^(SYSTEM_INVOICE_V[12]\|system-v[12]\|[a-f\d]{24})$/i, { message: 'Mã mẫu hóa đơn không hợp lệ.', }) |
| templateRevision | 35 | string (optional) | @IsOptional() @IsString() @Matches(/^[a-f\d]{64}$/) |
| scopeType | 40 | 'class' \| 'multi_class' (optional) | @IsOptional() @IsIn(['class', 'multi_class'], { message: 'Phạm vi hóa đơn không hợp lệ.', }) |
| classIds | 46 | string[] (optional) | @IsOptional() @Transform(({ value }) => normalizeStringArray(value)) @IsArray() @ArrayMaxSize(12) @IsMongoId({ each: true, message: 'Mã lớp học không hợp lệ.' }) |
| fromDate | 53 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Ngày bắt đầu không hợp lệ.' }) |
| toDate | 57 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Ngày kết thúc không hợp lệ.' }) |
| dueDate | 61 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Hạn thanh toán không hợp lệ.' }) |
| tuitionEntryIds | 65 | string[] (optional) | @IsOptional() @IsArray() @ArrayMaxSize(80) @IsMongoId({ each: true, message: 'Mã buổi học cần tính tiền không hợp lệ.' }) |
| targetSessionCount | 71 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(80) |
| discountAmount | 78 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(0) |
| adjustmentAmount | 84 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(0) |
| note | 90 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |
| teacherComment | 95 | string (optional) | @IsOptional() @IsString() @MaxLength(1200) |
| strengthsComment | 100 | string (optional) | @IsOptional() @IsString() @MaxLength(1200) |
| improvementsComment | 105 | string (optional) | @IsOptional() @IsString() @MaxLength(1200) |
| generalComment | 110 | string (optional) | @IsOptional() @IsString() @MaxLength(1200) |
| paymentNote | 115 | string (optional) | @IsOptional() @IsString() @MaxLength(700) |
| examRemarks | 120 | ReceiptExamRemarkDto[] (optional) | @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => ReceiptExamRemarkDto) |

Functions: `normalizeStringArray(value: unknown)` (dòng 127).

Exports: `ReceiptExamRemarkDto` (18), `IssueReceiptDto` (27).

### edutrack_be/src/modules/receipts/dto/query-billing.dto.ts

[edutrack_be/src/modules/receipts/dto/query-billing.dto.ts](../src/modules/receipts/dto/query-billing.dto.ts) — 41 dòng.

Dependencies: `class-transformer`, `class-validator`.

**QueryBillingDto** (dòng 10)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| classIds | 11 | string[] (optional) | @IsOptional() @Transform(({ value }) => normalizeStringArray(value)) @IsArray() @ArrayMaxSize(12) @IsMongoId({ each: true, message: 'Mã lớp học không hợp lệ.' }) |
| fromDate | 18 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Ngày bắt đầu không hợp lệ.' }) |
| toDate | 22 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Ngày kết thúc không hợp lệ.' }) |

Functions: `normalizeStringArray(value: unknown)` (dòng 27).

Exports: `QueryBillingDto` (10).

### edutrack_be/src/modules/receipts/dto/query-receipts.dto.ts

[edutrack_be/src/modules/receipts/dto/query-receipts.dto.ts](../src/modules/receipts/dto/query-receipts.dto.ts) — 25 dòng.

Dependencies: `class-validator`, `../../school-management/enums`.

**QueryReceiptsDto** (dòng 4)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| classId | 5 | string (optional) | @IsOptional() @IsMongoId({ message: 'Mã lớp học không hợp lệ.' }) |
| studentId | 9 | string (optional) | @IsOptional() @IsMongoId({ message: 'Mã học sinh không hợp lệ.' }) |
| paymentStatus | 13 | PaymentStatus (optional) | @IsOptional() @IsEnum(PaymentStatus, { message: 'Trạng thái thanh toán không hợp lệ.' }) |
| fromDate | 17 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Ngày bắt đầu không hợp lệ.' }) |
| toDate | 21 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Ngày kết thúc không hợp lệ.' }) |

Exports: `QueryReceiptsDto` (4).

### edutrack_be/src/modules/receipts/dto/update-receipt-payment.dto.ts

[edutrack_be/src/modules/receipts/dto/update-receipt-payment.dto.ts](../src/modules/receipts/dto/update-receipt-payment.dto.ts) — 43 dòng.

Dependencies: `class-transformer`, `class-validator`, `../../school-management/enums`.

**UpdateReceiptPaymentDto** (dòng 14)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| paymentStatus | 15 | PaymentStatus | @IsEnum(PaymentStatus, { message: 'Trạng thái thanh toán không hợp lệ.' }) |
| paidAmount | 18 | number (optional) | @IsOptional() @Type(() => Number) @IsInt() @Min(0) |
| paidAt | 24 | string (optional) | @IsOptional() @IsDateString({}, { message: 'Ngày thanh toán không hợp lệ.' }) |
| paymentNote | 28 | string (optional) | @IsOptional() @IsString() @MaxLength(700) |
| paymentProofUrl | 33 | string (optional) | @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(700) |
| paymentProofPublicId | 38 | string (optional) | @IsOptional() @IsString() @MaxLength(300) |

Exports: `UpdateReceiptPaymentDto` (14).

### edutrack_be/src/modules/receipts/receipt-design.service.spec.ts

[edutrack_be/src/modules/receipts/receipt-design.service.spec.ts](../src/modules/receipts/receipt-design.service.spec.ts) — 194 dòng.

Dependencies: `@nestjs/common`, `cheerio`, `../invoice-template/invoice-template.service`, `../invoice-template/constants/default-invoice-template`, `../invoice-template/constants/legacy-invoice-template`, `../invoice-template/constants/preview-receipt`, `./receipt-design.service`, `./receipt-template.service`, `./receipt-image-policy`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 17: receipt template selection and snapshots
- Dòng 31: resolves the owned selected template, or the default when omitted
- Dòng 43: rejects an overwritten template after preview and keeps the copied content immutable
- Dòng 64: fills regions from real multi-class receipt data and embeds built-in assets and QR
- Dòng 94: adds bank information to older custom templates without a payment region
- Dòng 112: marks one-on-one lessons in receipt previews and issued template HTML
- Dòng 136: fills legacy field templates without leaking demonstration data into issued invoices
- Dòng 155: rejects template resources that could make the PDF browser access arbitrary hosts

### edutrack_be/src/modules/receipts/receipt-design.service.ts

[edutrack_be/src/modules/receipts/receipt-design.service.ts](../src/modules/receipts/receipt-design.service.ts) — 153 dòng.

Dependencies: `@nestjs/common`, `node:crypto`, `cheerio`, `../invoice-template/invoice-template.service`, `../school-management/schemas/receipt-template-snapshot.schema`, `./receipt-template.service`, `../invoice-template/utils/sanitize-template`, `../invoice-template/utils/template-renderer`, `./receipt-image-policy`.

**ReceiptDesignService** (dòng 22) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| resolve | 29 | public resolve(teacherId: string, templateId?: string, expectedRevision?: string): Promise<ReceiptTemplateSnapshot> |  |
| metadata | 78 | public metadata(snapshot?: ReceiptTemplateSnapshot) |  |
| render | 84 | public render(receipt: Record<string, unknown>, template: ReceiptTemplateSnapshot, qr?: string, bankLogo?: string) |  |

Functions: `record(value: unknown): Record<string, unknown>` (dòng 148).

Exports: `ReceiptDesignService` (22).

### edutrack_be/src/modules/receipts/receipt-image-policy.ts

[edutrack_be/src/modules/receipts/receipt-image-policy.ts](../src/modules/receipts/receipt-image-policy.ts) — 46 dòng.

Functions: `receiptBuiltInImagePath(value: string)` (dòng 8); `isReceiptCloudImage(value: string)` (dòng 17); `isReceiptBrowserRequestAllowed(value: string)` (dòng 21); `isAllowedHttpsHost(value: string, hosts: string[])` (dòng 32).

Exports: `receiptBuiltInImagePath` (8), `isReceiptCloudImage` (17), `isReceiptBrowserRequestAllowed` (21).

### edutrack_be/src/modules/receipts/receipt-pdf-download.spec.ts

[edutrack_be/src/modules/receipts/receipt-pdf-download.spec.ts](../src/modules/receipts/receipt-pdf-download.spec.ts) — 123 dòng.

Dependencies: `./receipt-pdf-download`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 9: stored receipt PDF download
- Dòng 12: downloads an existing PDF with a deadline and without following redirects
- Dòng 24: does not fetch an unsafe stored URL: %s
- Dòng 38: rejects a successful non-PDF response instead of opening an empty viewer
- Dòng 45: rejects an oversized file before buffering it
- Dòng 54: also bounds streamed content when content-length is absent
- Dòng 70: receipt PDF download cache
- Dòng 73: coalesces concurrent loads and reuses successful bytes
- Dòng 93: does not cache failed loads and allows retry
- Dòng 104: expires entries after five minutes
- Dòng 114: evicts old entries instead of retaining every invoice indefinitely

### edutrack_be/src/modules/receipts/receipt-pdf-download.ts

[edutrack_be/src/modules/receipts/receipt-pdf-download.ts](../src/modules/receipts/receipt-pdf-download.ts) — 107 dòng.

**ReceiptPdfDownloadCache** (dòng 57)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| entries | 58 | = new Map< string, { buffer: Buffer; expiresAt: number } >() |  |
| pending | 62 | = new Map<string, Promise<Buffer>>() |  |
| bytes | 63 | = 0 |  |
| get | 65 | public get(key: string, load: () => Promise<Buffer>) |  |
| remove | 101 | private remove(key: string) |  |

Functions: `isReceiptPdf(buffer: Buffer)` (dòng 6); `downloadStoredReceiptPdf(value: string)` (dòng 10).

Exports: `isReceiptPdf` (6), `downloadStoredReceiptPdf` (10), `ReceiptPdfDownloadCache` (57).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 23: `fetch(url, { signal: AbortSignal.timeout(10_000), redirect: 'error', })`

### edutrack_be/src/modules/receipts/receipt-pdf.service.spec.ts

[edutrack_be/src/modules/receipts/receipt-pdf.service.spec.ts](../src/modules/receipts/receipt-pdf.service.spec.ts) — 52 dòng.

Dependencies: `./receipt-pdf.service`.

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
type PdfInternals = {
  tryLoadBrowserAutomation: () => Promise<unknown>;
  renderWithBrowser: (...args: unknown[]) => Promise<Buffer>;
  renderFallbackPdf: (...args: unknown[]) => Promise<Buffer>;
};
```

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 9: PDF template fidelity
- Dòng 17: does not silently replace a selected template with the fallback PDF layout
- Dòng 28: propagates browser errors so the receipt can be retried with its original design
- Dòng 42: retains fallback support for old receipts without a design snapshot

### edutrack_be/src/modules/receipts/receipt-pdf.service.ts

[edutrack_be/src/modules/receipts/receipt-pdf.service.ts](../src/modules/receipts/receipt-pdf.service.ts) — 1388 dòng.

Dependencies: `@nestjs/common`, `node:fs`, `node:path`, `./receipt-image-policy`.

**ReceiptPdfService** (dòng 13) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| stickerImageBuffer | 15 |  |  |
| render | 17 | public render(html: string, receipt: Record<string, any>, paymentQrDataUrl?: string, options: { bankLogoDataUrl?: string; requireHtml?: boolean } = {}) |  |
| renderWithBrowser | 54 | private renderWithBrowser(browserAutomation: { chromiumArgs?: string[]; executablePath?: string; module: any; }, html: string, restrictAssets = false) |  |
| printPageToPdf | 132 | private printPageToPdf(page: any) |  |
| createBrowserUserDataDir | 166 | private createBrowserUserDataDir() |  |
| tryLoadBrowserAutomation | 178 | private tryLoadBrowserAutomation() |  |
| tryLoadServerlessChromium | 216 | private tryLoadServerlessChromium() |  |
| dynamicImport | 251 | private dynamicImport(moduleName: string) |  |
| renderFallbackPdf | 260 | private renderFallbackPdf(receipt: Record<string, any>, paymentQrDataUrl?: string, bankLogoDataUrl?: string) |  |
| tryLoadPdfKit | 279 | private tryLoadPdfKit() |  |
| renderPdfKitReceipt | 289 | private renderPdfKitReceipt(PDFDocument: any, receipt: Record<string, any>, paymentQrDataUrl?: string, bankLogoDataUrl?: string) |  |
| registerVietnameseFonts | 323 | private registerVietnameseFonts(doc: any) |  |
| drawPdfKitReceipt | 357 | private drawPdfKitReceipt(doc: any, receipt: Record<string, any>, paymentQrDataUrl?: string, bankLogoDataUrl?: string, fonts?: { boldFont: string; regularFont: string; }) |  |
| drawSectionTitle | 491 | private drawSectionTitle(doc: any, y: number, title: string, color: string, fonts: { boldFont: string }) |  |
| drawLessonTable | 507 | private drawLessonTable(doc: any, sessions: any[], y: number, options: { boldFont: string; left: number; regularFont: string; width: number; }) |  |
| formatLessonContent | 612 | private formatLessonContent(item: any, fallback = 'Nội dung buổi học') |  |
| drawExamTable | 618 | private drawExamTable(doc: any, exams: any[], y: number, options: { boldFont: string; left: number; regularFont: string; width: number; }) |  |
| formatExamScoreText | 717 | private formatExamScoreText(exam: any) |  |
| drawCommentCards | 730 | private drawCommentCards(doc: any, receipt: Record<string, any>, y: number, options: { boldFont: string; left: number; regularFont: string; width: number; }) |  |
| drawPaymentArea | 785 | private drawPaymentArea(doc: any, receipt: Record<string, any>, paymentQrDataUrl: string \| undefined, bankLogoDataUrl: string \| undefined, y: number, options: { boldFont: string; left: number; regularFont: string; width: number; }) |  |
| drawTableRow | 964 | private drawTableRow(doc: any, y: number, values: unknown[], widths: number[], height: number, options: { background: string; boldFont: string; left: number; regularFont: string; }) |  |
| findExistingPath | 1006 | private findExistingPath(paths: Array<string \| undefined>) |  |
| findBrowserExecutablePath | 1010 | private findBrowserExecutablePath() |  |
| drawStickerImage | 1029 | private drawStickerImage(doc: any, x: number, y: number) |  |
| loadStickerBuffer | 1041 | private loadStickerBuffer() |  |
| dataUrlToBuffer | 1053 | private dataUrlToBuffer(value: string) |  |
| numberToPlainVietnameseMoney | 1063 | private numberToPlainVietnameseMoney(value: number) |  |
| renderBasicFallbackPdf | 1067 | private renderBasicFallbackPdf(receipt: Record<string, any>) |  |
| buildFallbackLines | 1103 | private buildFallbackLines(receipt: Record<string, any>) |  |
| buildTextCommands | 1163 | private buildTextCommands(lines: string[]) |  |
| wrapLine | 1178 | private wrapLine(value: string, maxLength: number) |  |
| uniqueNonEmpty | 1201 | private uniqueNonEmpty(values: unknown[]) |  |
| buildTuitionPriceNoteLines | 1216 | private buildTuitionPriceNoteLines(sessions: any[]) |  |
| buildTuitionPriceNotes | 1222 | private buildTuitionPriceNotes(sessions: any[]): TuitionPriceNote[] |  |
| formatSequenceRanges | 1288 | private formatSequenceRanges(values: number[]) |  |
| resolveSessionClassName | 1320 | private resolveSessionClassName(session: any) |  |
| resolveSessionSequence | 1329 | private resolveSessionSequence(session: any, index: number) |  |
| resolveSessionUnitPrice | 1339 | private resolveSessionUnitPrice(session: any) |  |
| formatMoney | 1349 | private formatMoney(value: number) |  |
| formatDate | 1353 | private formatDate(value?: string \| Date) |  |
| toPdfSafeText | 1372 | private toPdfSafeText(value: unknown) |  |
| escapePdfText | 1381 | private escapePdfText(value: string) |  |

Exports: `ReceiptPdfService` (13).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 8
type TuitionPriceNote = {
  label: string;
  unitPrice: number;
};
```

### edutrack_be/src/modules/receipts/receipt-template.layout.ts

[edutrack_be/src/modules/receipts/receipt-template.layout.ts](../src/modules/receipts/receipt-template.layout.ts) — 66 dòng.

Functions: `renderReceiptPage(content: ReceiptPageContent)` (dòng 21); `commentCard(title: string, content: string)` (dòng 63).

Exports: `ReceiptPageContent` (1), `renderReceiptPage` (21).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export type ReceiptPageContent = {
  student: string;
  class: string;
  metadata: string;
  sessions: string;
  exams: string;
  strengths: string;
  improvements: string;
  comment: string;
  total: string;
  payment: string;
  qr: string;
  prices: string;
  stickers: string;
  studentIcon: string;
  classIcon: string;
  pageClass?: string;
};
```

### edutrack_be/src/modules/receipts/receipt-template.service.ts

[edutrack_be/src/modules/receipts/receipt-template.service.ts](../src/modules/receipts/receipt-template.service.ts) — 791 dòng.

Dependencies: `@nestjs/common`, `node:fs`, `node:path`, `./receipt-template.styles`, `./receipt-template.layout`, `cheerio`, `../invoice-template/utils/region-renderer`, `./receipt-image-policy`.

**ReceiptTemplateService** (dòng 17) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| stickerDataUrl | 19 |  |  |
| logoDataUrl | 20 |  |  |
| embedBuiltInImages | 27 | public embedBuiltInImages(html: string) |  |
| embedBankLogo | 53 | public embedBankLogo(html: string, bankLogoDataUrl?: string) |  |
| renderCustomTemplate | 70 | public renderCustomTemplate(receipt: Record<string, any>, template: { html: string; css: string }, paymentQrDataUrl?: string, bankLogoDataUrl?: string) |  |
| ensurePaymentBankLine | 103 | public ensurePaymentBankLine(html: string, teacherSnapshot: Record<string, unknown>, bankLogoDataUrl?: string) |  |
| render | 155 | public render(receipt: Record<string, any>, paymentQrDataUrl?: string, bankLogoDataUrl?: string) |  |
| renderLessonTable | 229 | private renderLessonTable(sessions: any[], isMultiClass = false) |  |
| renderLessonCells | 277 | private renderLessonCells(item?: Record<string, any>, isMultiClass = false) |  |
| renderLessonContent | 292 | private renderLessonContent(item: Record<string, any>, isMultiClass = false) |  |
| renderExamTables | 320 | private renderExamTables(exams: any[], isMultiClass = false) |  |
| renderExamScoreCell | 373 | private renderExamScoreCell(exam: any) |  |
| renderExamTitle | 386 | private renderExamTitle(exam: Record<string, any>, isMultiClass = false) |  |
| uniqueNonEmpty | 395 | private uniqueNonEmpty(values: unknown[]) |  |
| getReceiptClassNames | 410 | private getReceiptClassNames(receipt: Record<string, any>) |  |
| getReceiptClassNameList | 414 | private getReceiptClassNameList(receipt: Record<string, any>) |  |
| paymentLine | 431 | private paymentLine(label: string, value?: string) |  |
| paymentBankLine | 435 | private paymentBankLine(bankName?: string, bankLogoUrl?: string) |  |
| normalizeLabel | 444 | private normalizeLabel(value: string) |  |
| stringValue | 453 | private stringValue(value: unknown) |  |
| safeBankLogoUrl | 457 | private safeBankLogoUrl(value?: string) |  |
| renderTuitionPriceNotes | 474 | private renderTuitionPriceNotes(sessions: any[]) |  |
| buildTuitionPriceNotes | 491 | private buildTuitionPriceNotes(sessions: any[]): TuitionPriceNote[] |  |
| formatSequenceRanges | 557 | private formatSequenceRanges(values: number[]) |  |
| resolveSessionClassName | 589 | private resolveSessionClassName(session: any) |  |
| resolveSessionSequence | 598 | private resolveSessionSequence(session: any, index: number) |  |
| resolveSessionUnitPrice | 608 | private resolveSessionUnitPrice(session: any) |  |
| renderSticker | 618 | private renderSticker(position: 'left' \| 'right') |  |
| renderInfoIcon | 626 | private renderInfoIcon(type: 'class' \| 'student') |  |
| loadStickerDataUrl | 634 | private loadStickerDataUrl() |  |
| loadImageDataUrl | 646 | private loadImageDataUrl(stickerPath?: string) |  |
| findExistingPath | 663 | private findExistingPath(paths: Array<string \| undefined>) |  |
| formatMoney | 667 | private formatMoney(value: number) |  |
| formatDate | 671 | private formatDate(value?: string \| Date) |  |
| numberToVietnameseWords | 690 | private numberToVietnameseWords(value: number) |  |
| readThreeDigits | 727 | private readThreeDigits(value: number, full: boolean) |  |
| capitalize | 772 | private capitalize(value: string) |  |
| escape | 776 | private escape(value: unknown) |  |

Functions: `record(value: unknown): Record<string, unknown>` (dòng 786).

Exports: `ReceiptTemplateService` (17).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 12
type TuitionPriceNote = {
  label: string;
  unitPrice: number;
};
```

### edutrack_be/src/modules/receipts/receipt-template.styles.ts

[edutrack_be/src/modules/receipts/receipt-template.styles.ts](../src/modules/receipts/receipt-template.styles.ts) — 392 dòng.

Exports: `RECEIPT_TEMPLATE_CSS` (1).

### edutrack_be/src/modules/receipts/receipts-download.spec.ts

[edutrack_be/src/modules/receipts/receipts-download.spec.ts](../src/modules/receipts/receipts-download.spec.ts) — 137 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./receipts.service`, `../school-management/enums`, `../school-management/schemas`.

Functions: `fixture()` (dòng 11).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 46: issued receipt downloads
- Dòng 49: uses the saved PDF and does not launch another render, including repeated views
- Dòng 70: checks ownership again even when the file bytes are cached
- Dòng 86: uses a new cache key after retry generates a newer PDF
- Dòng 97: falls back to the existing snapshot when the stored file is unavailable
- Dòng 113: keeps legacy receipts without a stored URL downloadable
- Dòng 122: also uses stored PDFs in bulk downloads after validating all ownership

### edutrack_be/src/modules/receipts/receipts-template-flow.spec.ts

[edutrack_be/src/modules/receipts/receipts-template-flow.spec.ts](../src/modules/receipts/receipts-template-flow.spec.ts) — 232 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `../school-management/schemas`, `../school-management/enums`, `../school-management/schemas/receipt-template-snapshot.schema`, `./receipts.service`, `./receipt-template.service`, `./dto/issue-receipt.dto`.

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 55
type Internals = {
  buildReceiptDraftForClasses: (
    ...args: unknown[]
  ) => Promise<ReturnType<typeof createDraft>>;
  resolveStudentReceiptClassIds: (...args: unknown[]) => Promise<string[]>;
  getTeacherPaymentQrDataUrl: (...args: unknown[]) => Promise<string>;
  generateReceiptNumber: (...args: unknown[]) => Promise<string>;
  createBillingCycleFromDraft: (
    ...args: unknown[]
  ) => Promise<{ _id: Types.ObjectId }>;
  renderAndUploadReceiptPdf: (...args: unknown[]) => Promise<void>;
  renderReceiptPdfBuffer: (receipt: ReceiptDocument) => Promise<Buffer>;
};
```

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 69: receipt template issue and retry wiring
- Dòng 124: persists selected design and rendered final invoice (merged=%s)
- Dòng 211: rejects stale template revisions before billing writes

### edutrack_be/src/modules/receipts/receipts.controller.ts

[edutrack_be/src/modules/receipts/receipts.controller.ts](../src/modules/receipts/receipts.controller.ts) — 282 dòng.

Dependencies: `@nestjs/common`, `@nestjs/platform-express`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `../cloudinary/cloudinary.service`, `express`, `./dto/download-receipts.dto`, `./dto/issue-receipt.dto`, `./dto/query-billing.dto`, `./dto/query-receipts.dto`, `./dto/update-receipt-payment.dto`, `./receipts.service`.

**ReceiptsController** (dòng 35) @Controller() @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getClassBillingOverview | 43 | public getClassBillingOverview(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Query() query: QueryBillingDto) | @Get('classes/:classId/billing/overview') |
| getBillingCandidates | 56 | public getBillingCandidates(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Query() query: QueryBillingDto) | @Get('classes/:classId/students/:studentId/billing-candidates') |
| getStudentBillingOverview | 71 | public getStudentBillingOverview(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Query() query: QueryBillingDto) | @Get('students/:studentId/billing/overview') |
| getStudentBillingCandidates | 84 | public getStudentBillingCandidates(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Query() query: QueryBillingDto) | @Get('students/:studentId/billing-candidates') |
| previewReceipt | 97 | public previewReceipt(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @Post('classes/:classId/students/:studentId/receipts/preview') |
| previewStudentReceipt | 112 | public previewStudentReceipt(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @Post('students/:studentId/receipts/preview') |
| issueReceipt | 125 | public issueReceipt(@CurrentUser() user: JwtUser, @Param('classId') classId: string, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @Post('classes/:classId/students/:studentId/receipts') |
| issueStudentReceipt | 140 | public issueStudentReceipt(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Body() dto: IssueReceiptDto) | @Post('students/:studentId/receipts') |
| listReceipts | 153 | public listReceipts(@CurrentUser() user: JwtUser, @Query() query: QueryReceiptsDto) | @Get('receipts') |
| downloadReceipts | 158 | public downloadReceipts(@CurrentUser() user: JwtUser, @Body() dto: DownloadReceiptsDto, @Res({ passthrough: true }) response: Response) | @Post('receipts/download-bulk') |
| findReceipt | 184 | public findReceipt(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string) | @Get('receipts/:receiptId') @Header('Cache-Control', 'no-store') |
| downloadReceipt | 193 | public downloadReceipt(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string, @Res({ passthrough: true }) response: Response) | @Get('receipts/:receiptId/download') |
| retryRenderPdf | 219 | public retryRenderPdf(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string) | @Post('receipts/:receiptId/render-pdf') |
| uploadPaymentProof | 227 | public uploadPaymentProof(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string, @UploadedFile() file?: UploadImageFile) | @Post('receipts/:receiptId/payment-proof') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024, }, }), ) |
| updatePayment | 253 | public updatePayment(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string, @Body() dto: UpdateReceiptPaymentDto) | @Patch('receipts/:receiptId/payment') |
| cancelReceipt | 262 | public cancelReceipt(@CurrentUser() user: JwtUser, @Param('receiptId') receiptId: string) | @Delete('receipts/:receiptId') |
| buildFileContentDisposition | 270 | private buildFileContentDisposition(fileName: string) |  |

Exports: `ReceiptsController` (35).

### edutrack_be/src/modules/receipts/receipts.module.ts

[edutrack_be/src/modules/receipts/receipts.module.ts](../src/modules/receipts/receipts.module.ts) — 31 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `../cloudinary/cloudinary.module`, `../school-management/school-management.module`, `../users/schemas/user.schema`, `./receipt-pdf.service`, `./receipt-template.service`, `./receipts.controller`, `./receipts.service`, `../invoice-template/invoice-template.module`, `./receipt-design.service`, `../users/users.module`.

**ReceiptsModule** (dòng 14) @Module({ imports: [ SchoolManagementModule, CloudinaryModule, InvoiceTemplateModule, UsersModule, MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]), ], controllers: [ReceiptsController], providers: [ ReceiptsService, ReceiptTemplateService, ReceiptPdfService, ReceiptDesignService, ], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `ReceiptsModule` (14).

### edutrack_be/src/modules/receipts/receipts.service.ts

[edutrack_be/src/modules/receipts/receipts.service.ts](../src/modules/receipts/receipts.service.ts) — 3018 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `mongoose`, `../school-management/enums`, `../school-management/schemas`, `../users/schemas/user.schema`, `../users/bank-directory.service`, `../cloudinary/cloudinary.service`, `./dto/issue-receipt.dto`, `./dto/query-billing.dto`, `./dto/query-receipts.dto`, `./dto/update-receipt-payment.dto`, `./receipt-pdf.service`, `./receipt-template.service`, `./receipt-design.service`, `./receipt-pdf-download`, `../school-management/schemas/receipt-template-snapshot.schema`.

**ReceiptsService** (dòng 121) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| pdfDownloads | 123 |  |  |
| getClassBillingOverview | 157 | public getClassBillingOverview(teacherIdStr: string, classIdStr: string, query: QueryBillingDto) |  |
| getBillingCandidates | 289 | public getBillingCandidates(teacherIdStr: string, classIdStr: string, studentIdStr: string, query: QueryBillingDto) |  |
| getStudentBillingOverview | 306 | public getStudentBillingOverview(teacherIdStr: string, studentIdStr: string, query: QueryBillingDto) |  |
| getStudentBillingCandidates | 444 | public getStudentBillingCandidates(teacherIdStr: string, studentIdStr: string, query: QueryBillingDto) |  |
| getBillingCandidatesForClasses | 465 | private getBillingCandidatesForClasses(teacherId: Types.ObjectId, studentId: Types.ObjectId, classIds: Types.ObjectId[], query: QueryBillingDto) |  |
| previewReceipt | 528 | public previewReceipt(teacherIdStr: string, classIdStr: string, studentIdStr: string, dto: IssueReceiptDto) |  |
| previewStudentReceipt | 558 | public previewStudentReceipt(teacherIdStr: string, studentIdStr: string, dto: IssueReceiptDto) |  |
| issueReceipt | 592 | public issueReceipt(teacherIdStr: string, classIdStr: string, studentIdStr: string, dto: IssueReceiptDto) |  |
| issueStudentReceipt | 641 | public issueStudentReceipt(teacherIdStr: string, studentIdStr: string, dto: IssueReceiptDto) |  |
| listReceipts | 700 | public listReceipts(teacherIdStr: string, query: QueryReceiptsDto) |  |
| findReceiptById | 741 | public findReceiptById(teacherIdStr: string, receiptIdStr: string) |  |
| getReceiptDownload | 750 | public getReceiptDownload(teacherIdStr: string, receiptIdStr: string) |  |
| getReceiptsBulkDownload | 763 | public getReceiptsBulkDownload(teacherIdStr: string, receiptIdStrs: string[]) |  |
| retryRenderPdf | 829 | public retryRenderPdf(teacherIdStr: string, receiptIdStr: string) |  |
| validateReceiptOwnership | 835 | public validateReceiptOwnership(teacherIdStr: string, receiptIdStr: string) |  |
| updatePayment | 841 | public updatePayment(teacherIdStr: string, receiptIdStr: string, dto: UpdateReceiptPaymentDto) |  |
| cancelReceipt | 924 | public cancelReceipt(teacherIdStr: string, receiptIdStr: string) |  |
| persistIssuedReceipt | 944 | private persistIssuedReceipt(teacherIdStr: string, classIdStr: string, studentIdStr: string, dto: IssueReceiptDto, session?: ClientSession) |  |
| persistIssuedReceiptForClasses | 960 | private persistIssuedReceiptForClasses(teacherIdStr: string, classIdStrs: string[], studentIdStr: string, dto: IssueReceiptDto, session?: ClientSession) |  |
| buildReceiptDraft | 1101 | private buildReceiptDraft(teacherIdStr: string, classIdStr: string, studentIdStr: string, dto: IssueReceiptDto, session?: ClientSession): Promise<ReceiptDraft> |  |
| buildReceiptDraftForClasses | 1117 | private buildReceiptDraftForClasses(teacherIdStr: string, classIdStrs: string[], studentIdStr: string, dto: IssueReceiptDto, session?: ClientSession): Promise<ReceiptDraft> |  |
| renderAndUploadReceiptPdf | 1258 | private renderAndUploadReceiptPdf(teacherIdStr: string, receiptIdStr: string) |  |
| getDownloadableReceiptPdf | 1313 | private getDownloadableReceiptPdf(receipt: ReceiptDocument) |  |
| renderReceiptPdfBuffer | 1332 | private renderReceiptPdfBuffer(receipt: ReceiptDocument) |  |
| cancelReceiptCore | 1390 | private cancelReceiptCore(teacherIdStr: string, receiptIdStr: string, session?: ClientSession) |  |
| findUnbilledTuitionEntries | 1480 | private findUnbilledTuitionEntries(teacherId: Types.ObjectId, classIds: Types.ObjectId[], studentId: Types.ObjectId, range: DateRange, tuitionEntryIds?: string[], session?: ClientSession) |  |
| findAttendanceMap | 1596 | private findAttendanceMap(teacherId: Types.ObjectId, attendanceIds: Types.ObjectId[], session?: ClientSession) |  |
| findAttendanceBySessionStudentMap | 1623 | private findAttendanceBySessionStudentMap(teacherId: Types.ObjectId, classIds: Types.ObjectId[], studentId: Types.ObjectId, sessionIds: Types.ObjectId[], session?: ClientSession) |  |
| resolveReceiptAttendanceIds | 1660 | private resolveReceiptAttendanceIds(teacherId: Types.ObjectId, classIds: Types.ObjectId[], studentId: Types.ObjectId, refs: ReceiptAttendanceRef[], session?: ClientSession) |  |
| findSessionMap | 1703 | private findSessionMap(teacherId: Types.ObjectId, sessionIds: Types.ObjectId[], session?: ClientSession) |  |
| findExamSnapshots | 1730 | private findExamSnapshots(teacherId: Types.ObjectId, classIds: Types.ObjectId[], studentId: Types.ObjectId, classMap: Map<string, ClassDocument>, periodStart: Date, periodEnd: Date, examRemarkMap: Map<string, string>, session?: ClientSession): Promise<Array<Record<string, unknown>>> |  |
| validateBillingScope | 1811 | private validateBillingScope(teacherId: Types.ObjectId, classId: Types.ObjectId, studentId: Types.ObjectId, session?: ClientSession, includeTeacher = false) |  |
| validateMultiClassBillingScope | 1871 | private validateMultiClassBillingScope(teacherId: Types.ObjectId, classIds: Types.ObjectId[], studentId: Types.ObjectId, session?: ClientSession, includeTeacher = false) |  |
| findStudentForTeacherOrThrow | 1950 | private findStudentForTeacherOrThrow(teacherId: Types.ObjectId, studentId: Types.ObjectId) |  |
| findClassesForTeacherOrThrow | 1968 | private findClassesForTeacherOrThrow(teacherId: Types.ObjectId, classIds: Types.ObjectId[], session?: ClientSession) |  |
| resolveStudentBillingClassIds | 1998 | private resolveStudentBillingClassIds(teacherId: Types.ObjectId, studentId: Types.ObjectId, rawClassIds?: string[], session?: ClientSession) |  |
| filterActiveClassIds | 2045 | private filterActiveClassIds(classIds: Types.ObjectId[], teacherId: Types.ObjectId, session?: ClientSession): Promise<Types.ObjectId[]> |  |
| resolveStudentReceiptClassIds | 2072 | private resolveStudentReceiptClassIds(teacherIdStr: string, studentIdStr: string, dto: IssueReceiptDto, session?: ClientSession) |  |
| toClassDocumentMap | 2095 | private toClassDocumentMap(classrooms: ClassDocument[]) |  |
| withClassMetadata | 2101 | private withClassMetadata(tuitionEntries: Array<Record<string, any>>, classMap: Map<string, ClassDocument>): Array<Record<string, any>> |  |
| getReceiptClassIds | 2134 | private getReceiptClassIds(receipt: Record<string, any>) |  |
| getReceiptClassNames | 2144 | private getReceiptClassNames(receipt: Record<string, any>) |  |
| getReceiptClassObjectIds | 2161 | private getReceiptClassObjectIds(receipt: Record<string, any>) |  |
| findClassForTeacherOrThrow | 2169 | private findClassForTeacherOrThrow(teacherId: Types.ObjectId, classId: Types.ObjectId) |  |
| findReceiptForTeacherOrThrow | 2188 | private findReceiptForTeacherOrThrow(teacherIdStr: string, receiptIdStr: string, session?: ClientSession) |  |
| createBillingCycleFromDraft | 2213 | private createBillingCycleFromDraft(draft: ReceiptDraft, session?: ClientSession) |  |
| generateReceiptNumber | 2251 | private generateReceiptNumber(teacherId: Types.ObjectId, session?: ClientSession) |  |
| resolvePaidAmount | 2273 | private resolvePaidAmount(dto: UpdateReceiptPaymentDto, totalAmount: number) |  |
| resolveDraftPeriod | 2299 | private resolveDraftPeriod(range: DateRange, tuitionEntries: Array<Record<string, any>>) |  |
| parseDateRange | 2339 | private parseDateRange(fromDate?: string, toDate?: string): DateRange |  |
| assignDateRangeFilter | 2359 | private assignDateRangeFilter(filter: Record<string, unknown>, field: string, range: DateRange) |  |
| parseDate | 2379 | private parseDate(value: string, label: string) |  |
| endOfVietnamDate | 2411 | private endOfVietnamDate(date: Date) |  |
| toVietnamDateKey | 2420 | private toVietnamDateKey(date: Date) |  |
| getTeacherPaymentQrDataUrl | 2429 | private getTeacherPaymentQrDataUrl(teacherId: Types.ObjectId) |  |
| getBankLogoDataUrl | 2447 | private getBankLogoDataUrl(teacherSnapshot: Record<string, unknown>) |  |
| renderReceiptDesign | 2457 | private renderReceiptDesign(receipt: Record<string, unknown>, template: ReceiptTemplateSnapshot, paymentQrDataUrl?: string, bankLogoDataUrl?: string) |  |
| toBuffer | 2473 | private toBuffer(value: unknown) |  |
| toReceiptPreviewResponse | 2514 | private toReceiptPreviewResponse(draft: ReceiptDraft) |  |
| toReceiptListItem | 2557 | private toReceiptListItem(receipt: Record<string, any>) |  |
| getPeriodString | 2587 | private getPeriodString(receipt: ReceiptDocument \| Record<string, any>) |  |
| buildReceiptPdfFileName | 2604 | private buildReceiptPdfFileName(receipt: ReceiptDocument \| Record<string, any>) |  |
| toUniqueZipFileName | 2622 | private toUniqueZipFileName(fileName: string, seenFileNames: Set<string>) |  |
| toZipEntryFileName | 2649 | private toZipEntryFileName(fileName: string) |  |
| buildZipArchive | 2660 | private buildZipArchive(files: Array<{ buffer: Buffer; fileName: string; modifiedAt: Date }>) |  |
| toZipDosDateTime | 2741 | private toZipDosDateTime(value: Date) |  |
| crc32 | 2757 | private crc32(buffer: Buffer) |  |
| toFileNamePart | 2767 | private toFileNamePart(value: unknown, fallback: string) |  |
| toReceiptResponse | 2786 | private toReceiptResponse(receipt: ReceiptDocument \| Record<string, any>) |  |
| toTeacherSnapshot | 2844 | private toTeacherSnapshot(teacher: UserDocument) |  |
| toClassSnapshot | 2863 | private toClassSnapshot(classroom: ClassDocument) |  |
| toClassSnapshotResponse | 2873 | private toClassSnapshotResponse(snapshot?: Record<string, any>) |  |
| toReceiptSessionSnapshotResponse | 2884 | private toReceiptSessionSnapshotResponse(item: Record<string, any>) |  |
| toReceiptExamSnapshotResponse | 2897 | private toReceiptExamSnapshotResponse(item: Record<string, any>) |  |
| toClassSummary | 2906 | private toClassSummary(classroom: ClassDocument) |  |
| toStudentSnapshot | 2916 | private toStudentSnapshot(student: StudentDocument) |  |
| toStudentResponse | 2926 | private toStudentResponse(student: StudentDocument \| Record<string, any>) |  |
| toUniqueObjectIds | 2947 | private toUniqueObjectIds(values: unknown[]) |  |
| toObjectId | 2972 | private toObjectId(value: string, fieldName: string) |  |
| getErrorMessage | 2980 | private getErrorMessage(error: unknown) |  |
| isTransactionUnsupportedError | 2988 | private isTransactionUnsupportedError(error: unknown) |  |
| getErrorCode | 3005 | private getErrorCode(error: unknown) |  |

Exports: `ReceiptsService` (121).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 78
type DateRange = {
  from?: Date;
  to?: Date;
};
// line 83
type ReceiptDraft = {
  templateSnapshot: ReceiptTemplateSnapshot;
  teacherId: Types.ObjectId;
  classId: Types.ObjectId;
  classIds: Types.ObjectId[];
  primaryClassId: Types.ObjectId;
  scopeType: ReceiptScope;
  studentId: Types.ObjectId;
  periodStart: Date;
  periodEnd: Date;
  dueDate?: Date;
  reason: ReceiptReason;
  teacherSnapshot: Record<string, unknown>;
  classSnapshot: Record<string, unknown>;
  classSnapshots: Array<Record<string, unknown>>;
  studentSnapshot: Record<string, unknown>;
  sessions: Array<Record<string, unknown>>;
  exams: Array<Record<string, unknown>>;
  selectedTuitionEntryIds: Types.ObjectId[];
  selectedAttendanceIds: Types.ObjectId[];
  lessonCount: number;
  subtotal: number;
  discountAmount: number;
  adjustmentAmount: number;
  totalAmount: number;
  note?: string;
  teacherComment?: string;
  strengthsComment?: string;
  improvementsComment?: string;
  generalComment?: string;
  paymentNote?: string;
};
// line 116
type ReceiptAttendanceRef = {
  attendanceId?: unknown;
  sessionId?: unknown;
};
```

### edutrack_be/src/modules/schedules/dto/check-schedule.dto.ts

[edutrack_be/src/modules/schedules/dto/check-schedule.dto.ts](../src/modules/schedules/dto/check-schedule.dto.ts) — 71 dòng.

Dependencies: `class-transformer`, `class-validator`, `../../classes/dto/create-fixed-schedule.dto`, `../../classes/dto/create-temporary-schedule.dto`.

**CheckFixedScheduleDto** (dòng 15)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| classId | 16 | string | @IsMongoId() |

**CheckTemporaryScheduleDto** (dòng 19)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| classId | 20 | string | @IsMongoId() |
| ignoreOverrideId | 23 | string (optional) | @IsOptional() @IsMongoId() |

**ScheduleAvailabilityDto** (dòng 27)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| classId | 28 | string | @IsMongoId() |
| mode | 31 | 'fixed' \| 'temporary' | @IsIn(['fixed', 'temporary']) |
| date | 34 | string | @IsString() |
| dayOfWeek | 37 | number (optional) | @IsOptional() @IsInt() @Min(1) @Max(7) |
| duration | 43 | number | @Type(() => Number) @IsInt() @Min(1) @Max(1439) |
| startTime | 49 | string | @Matches(/^([01]\d\|2[0-3]):[0-5]\d$/) |
| endTime | 52 | string | @Matches(/^([01]\d\|2[0-3]):[0-5]\d$/) |
| ignoreOverrideId | 55 | string (optional) | @IsOptional() @IsMongoId() |
| originalDate | 59 | string (optional) | @IsOptional() @IsString() |
| originalStartTime | 63 | string (optional) | @IsOptional() @Matches(/^([01]\d\|2[0-3]):[0-5]\d$/) |
| originalEndTime | 67 | string (optional) | @IsOptional() @Matches(/^([01]\d\|2[0-3]):[0-5]\d$/) |

Exports: `CheckFixedScheduleDto` (15), `CheckTemporaryScheduleDto` (19), `ScheduleAvailabilityDto` (27).

### edutrack_be/src/modules/schedules/dto/query-teacher-week-schedule.dto.ts

[edutrack_be/src/modules/schedules/dto/query-teacher-week-schedule.dto.ts](../src/modules/schedules/dto/query-teacher-week-schedule.dto.ts) — 8 dòng.

Dependencies: `class-validator`.

**QueryTeacherWeekScheduleDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| weekStart | 4 | string (optional) | @IsOptional() @Matches(/^\d{4}-\d{2}-\d{2}$/) |

Exports: `QueryTeacherWeekScheduleDto` (3).

### edutrack_be/src/modules/schedules/push-reminder-store.service.ts

[edutrack_be/src/modules/schedules/push-reminder-store.service.ts](../src/modules/schedules/push-reminder-store.service.ts) — 63 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `node:crypto`, `mongoose`, `./schemas/push-reminder.schema`.

**PushReminderStore** (dòng 10) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| claim | 17 | public claim(key: string, now: Date): Promise<string \| null> |  |
| finish | 50 | public finish(key: string, token: string, sent: boolean) |  |

Exports: `PushReminderStore` (10).

### edutrack_be/src/modules/schedules/schedule-conflict.engine.spec.ts

[edutrack_be/src/modules/schedules/schedule-conflict.engine.spec.ts](../src/modules/schedules/schedule-conflict.engine.spec.ts) — 334 dòng.

Dependencies: `./schedule-conflict.engine`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 52: Schedule conflicts: Vietnam local time
- Dòng 53: blocks overlapping fixed range %s-%s
- Dòng 65: allows touching fixed boundaries %s-%s
- Dòng 75: rejects intersecting draft slots, allows different weekdays
- Dòng 89: uses old and future versions by effective date, without a lookahead cap
- Dòng 107: does not report overlap if no matching weekday occurs during the shared date range
- Dòng 117: ends inserted version at the next scheduled version of the same class
- Dòng 126: ignores replaced same-class fixed versions
- Dòng 132: warns on future temporary overlaps but permits fixed creation
- Dòng 149: still blocks recurring conflict even if that occurrence has been cancelled
- Dòng 166: excludes exactly the original occurrence when moving within its own time range
- Dòng 176: still checks other classes while excluding the source
- Dòng 185: does not exclude another occurrence of the same weekly slot next week
- Dòng 191: ignores the edited override, not other temporary schedules
- Dòng 217: preserves other same-day occurrences when applying an override
- Dòng 227: makes cancelled slots available and does not reserve cancellations
- Dòng 251: rejects ambiguous, nonexistent or already moved source occurrences
- Dòng 273: uses a future version on its boundary date
- Dòng 287: rejects invalid dates, backwards ranges, midnight rollover and AM/PM
- Dòng 300: requires a valid source date when cancelling a lesson
- Dòng 316: finds free intervals after merging occupied ranges and respects minimum duration

### edutrack_be/src/modules/schedules/schedule-conflict.engine.ts

[edutrack_be/src/modules/schedules/schedule-conflict.engine.ts](../src/modules/schedules/schedule-conflict.engine.ts) — 391 dòng.

Dependencies: `@nestjs/common`.

Functions: `isStandaloneAction(action: TemporarySlot['action'])` (dòng 44); `dateKey(value: Date)` (dòng 49); `validDate(value: string \| undefined): string` (dòng 52); `dayOfWeek(date: string)` (dòng 65); `addDate(date: string, days: number)` (dòng 68); `validateTime(slot: { startTime?: string; endTime?: string; }): asserts slot is TimeSlot` (dòng 71); `overlaps(a: TimeSlot, b: TimeSlot)` (dòng 88); `effectiveVersions(versions: FixedVersion[])` (dòng 93); `candidateEnd(snapshot: ScheduleSnapshot, classId: string, from: string)` (dòng 114); `firstOccurrence(from: string, to: string \| undefined, weekday: number)` (dòng 124); `fixedOnDate(snapshot: ScheduleSnapshot, date: string): OccupiedSlot[]` (dòng 132); `sourceMatches(event: OccupiedSlot, schedule: TemporarySlot)` (dòng 150); `occupiedOnDate(snapshot: ScheduleSnapshot, date: string, ignoreId?: string): OccupiedSlot[]` (dòng 165); `conflict(snapshot: ScheduleSnapshot, event: OccupiedSlot): ScheduleConflict` (dòng 197); `checkFixed(snapshot: ScheduleSnapshot, classId: string, from: string, slots: WeeklySlot[]): ConflictResult` (dòng 209); `resolveSource(snapshot: ScheduleSnapshot, draft: TemporarySlot, ignoreId?: string)` (dòng 303); `checkTemporary(snapshot: ScheduleSnapshot, draft: TemporarySlot, ignoreId?: string): ConflictResult` (dòng 339); `freeIntervals(busy: TimeSlot[], startTime: string, endTime: string, duration: number): TimeSlot[]` (dòng 364).

Exports: `TimeSlot` (3), `WeeklySlot` (4), `FixedVersion` (5), `TemporarySlot` (13), `ScheduleSnapshot` (24), `OccupiedSlot` (29), `ScheduleConflict` (35), `ConflictResult` (39), `dateKey` (49), `validDate` (52), `dayOfWeek` (65), `addDate` (68), `validateTime` (71), `overlaps` (88), `effectiveVersions` (93), `candidateEnd` (114), `fixedOnDate` (132), `sourceMatches` (150), `occupiedOnDate` (165), `conflict` (197), `checkFixed` (209), `resolveSource` (303), `checkTemporary` (339), `freeIntervals` (364).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
export type TimeSlot = { startTime: string; endTime: string };
// line 4
export type WeeklySlot = TimeSlot & { dayOfWeek: number };
// line 5
export type FixedVersion = {
  id: string;
  classId: string;
  version: number;
  from: string;
  to?: string;
  schedules: WeeklySlot[];
};
// line 13
export type TemporarySlot = {
  id: string;
  classId: string;
  action: 'extra' | 'one_on_one' | 'reschedule' | 'cancel';
  originalDate?: string;
  newDate?: string;
  originalStartTime?: string;
  originalEndTime?: string;
  startTime?: string;
  endTime?: string;
};
// line 24
export type ScheduleSnapshot = {
  classes: Map<string, string>;
  versions: FixedVersion[];
  overrides: TemporarySlot[];
};
// line 29
export type OccupiedSlot = TimeSlot & {
  classId: string;
  scheduleId: string;
  date: string;
  type: 'fixed' | 'temporary';
};
// line 35
export type ScheduleConflict = OccupiedSlot & {
  className: string;
  message: string;
};
// line 39
export type ConflictResult = {
  blockingConflicts: ScheduleConflict[];
  warnings: ScheduleConflict[];
};
```

### edutrack_be/src/modules/schedules/schedule-conflicts.service.spec.ts

[edutrack_be/src/modules/schedules/schedule-conflicts.service.spec.ts](../src/modules/schedules/schedule-conflicts.service.spec.ts) — 571 dòng.

Dependencies: `@nestjs/testing`, `@nestjs/mongoose`, `mongoose`, `./schedule-conflicts.service`, `../school-management/enums`, `./schedule-conflict.engine`.

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 15
type QueryStub = {
  select: () => QueryStub;
  lean: () => QueryStub;
  exec: () => Promise<unknown>;
};
// line 20
type SessionQueryFilter = {
  $or: Array<{
    sourceKey?: string;
    timeStorage?: string | { $ne: string };
    startTime?: string;
    endTime?: string;
  }>;
};
```

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 37: ScheduleConflictsService
- Dòng 85: resolves Nest model dependencies and scopes all reads to JWT teacher and owned classes
- Dòng 96: rejects classes not owned by the teacher before schedule reads
- Dòng 102: converts UTC early-morning weekly times back to the correct Vietnam weekday
- Dòng 121: keeps legacy Vietnam times unchanged
- Dòng 138: rejects exclusion of another class override
- Dòng 153: blocks restoring a fixed source now occupied by another class
- Dòng 192: blocks cancelling every fixed lesson in a day when one was attended
- Dòng 235: blocks creating a reschedule for a fixed lesson already attended
- Dòng 264: blocks revoking an attended temporary lesson and normalizes UTC times
- Dòng 302: checks the old target before editing a rescheduled lesson
- Dòng 358: allows changing a scheduled lesson that has no attendance records
- Dòng 373: allows %s of a legacy completed fixed lesson after all attendance was cleared
- Dòng 408: allows revoking an extra lesson with stale completed status but no attendance
- Dòng 433: blocks legacy sessions that have attendance records but are not completed
- Dòng 453: keeps billed lessons locked even if their attendance record is missing
- Dòng 474: blocks bulk removal when a suspended schedule would delete an attended override
- Dòng 526: rejects bulk removal when an override belongs to another class
- Dòng 551: does not run a second mutation while another teacher write lease exists
- Dòng 559: releases the teacher lock when saving fails

### edutrack_be/src/modules/schedules/schedule-conflicts.service.ts

[edutrack_be/src/modules/schedules/schedule-conflicts.service.ts](../src/modules/schedules/schedule-conflicts.service.ts) — 527 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `node:crypto`, `mongoose`, `../../common/utils/vietnam-time`, `../school-management/enums`, `../school-management/schemas/attendance.schema`, `../school-management/schemas/class.schema`, `../school-management/schemas/class-session.schema`, `../school-management/schemas/schedule-version.schema`, `../school-management/schemas/schedule-override.schema`, `../school-management/schemas/tuition-entry.schema`, `../classes/dto/create-fixed-schedule.dto`, `../classes/dto/create-temporary-schedule.dto`, `./dto/check-schedule.dto`, `./schedule-conflict.engine`.

**ScheduleConflictsService** (dòng 65) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| snapshot | 82 | public snapshot(teacherId: string, classId: string): Promise<ScheduleSnapshot> |  |
| checkFixed | 139 | public checkFixed(teacherId: string, classId: string, dto: CreateFixedScheduleDto) |  |
| checkTemporary | 151 | public checkTemporary(teacherId: string, classId: string, dto: CreateTemporaryScheduleDto, ignoreId?: string) |  |
| availability | 213 | public availability(teacherId: string, dto: ScheduleAvailabilityDto) |  |
| sourceSlots | 251 | public sourceSlots(teacherId: string, classId: string, date: string, ignoreId?: string) |  |
| assertAvailable | 271 | public assertAvailable(result: ConflictResult) |  |
| assertCanRevoke | 279 | public assertCanRevoke(teacherId: string, classId: string, id: string) |  |
| assertOverridesNotAttended | 320 | public assertOverridesNotAttended(teacherId: string, classId: string, ids: string[]) |  |
| affectedOccurrences | 350 | private affectedOccurrences(snapshot: ScheduleSnapshot, schedule: TemporarySlot): AttendanceOccurrence[] |  |
| uniqueOccurrences | 399 | private uniqueOccurrences(occurrences: AttendanceOccurrence[]) |  |
| assertOccurrencesNotAttended | 410 | private assertOccurrencesNotAttended(teacherId: string, classId: string, occurrences: AttendanceOccurrence[]) |  |
| occurrenceSessionFilters | 461 | private occurrenceSessionFilters(classId: string, occurrence: AttendanceOccurrence) |  |
| checkOwnedOverride | 487 | private checkOwnedOverride(snapshot: ScheduleSnapshot, classId: string, id?: string) |  |
| withTeacherWrite | 500 | public withTeacherWrite(teacherId: string, write: () => Promise<T>): Promise<T> |  |

Exports: `ScheduleConflictsService` (65).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 60
type AttendanceOccurrence = Pick<
  OccupiedSlot,
  'date' | 'startTime' | 'endTime'
>;
```

### edutrack_be/src/modules/schedules/schedules-cron.service.spec.ts

[edutrack_be/src/modules/schedules/schedules-cron.service.spec.ts](../src/modules/schedules/schedules-cron.service.spec.ts) — 329 dòng.

Dependencies: `@nestjs/common`, `mongoose`, `./schedules-cron.service`, `./schedules.service`.

Functions: `query(value: T)` (dòng 6).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 13: Scheduled push reminders
- Dòng 79: sends pre-class reminders at %s Vietnam time including catch-up
- Dòng 102: does not send outside reminder windows at %s
- Dòng 111: reminds unrecorded attendance at %s
- Dòng 137: skips recorded/cancelled attendance and supports UTC/legacy session matching
- Dòng 160: does not remind attendance after a short lesson has ended
- Dòng 167: skips cancelled and incomplete schedule events
- Dòng 179: sends for %s events returned by the calendar
- Dòng 188: releases unsent reminders for retry when listener returns %j
- Dòng 211: releases a claim and reports status after delivery throws
- Dòng 228: does not send already claimed or delivered reminders
- Dòng 235: fetches both weeks for an upcoming Monday class near Sunday midnight
- Dòng 256: does not overlap scans and recovers from a failed teacher query
- Dòng 277: continues to another teacher when a calendar lookup fails
- Dòng 292: records a heartbeat even with no subscriptions
- Dòng 301: does not send stale pre-class reminders after a slow calendar query
- Dòng 311: rechecks the delivery window after a delayed lease at %s

### edutrack_be/src/modules/schedules/schedules-cron.service.ts

[edutrack_be/src/modules/schedules/schedules-cron.service.ts](../src/modules/schedules/schedules-cron.service.ts) — 253 dòng.

Dependencies: `@nestjs/common`, `@nestjs/schedule`, `@nestjs/mongoose`, `mongoose`, `@nestjs/event-emitter`, `../users/schemas/user.schema`, `../school-management/schemas/class-session.schema`, `../school-management/enums/session-status.enum`, `./schedules.service`, `../../common/utils/vietnam-time`, `./push-reminder-store.service`.

**SchedulesCronService** (dòng 22) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 24 |  |  |
| running | 25 |  |  |
| lastStartedAt | 26 | string \| null |  |
| lastCompletedAt | 27 | string \| null |  |
| lastError | 28 | string \| null |  |
| getStatus | 39 | public getStatus() |  |
| scanAfterStartup | 49 | public scanAfterStartup() | @Timeout('initial-push-reminders', 5_000) |
| handleCron | 54 | public handleCron() | @Cron(CronExpression.EVERY_MINUTE, { name: 'push-reminders', waitForCompletion: true, }) |
| reminderWindow | 173 | private reminderWindow(start: number, end: number) |  |
| getNearbyEvents | 185 | private getNearbyEvents(teacherId: string, now: Date) |  |
| isSessionFinished | 211 | private isSessionFinished(teacherId: Types.ObjectId, event: TeacherScheduleEventResponse) |  |
| vietnamDate | 249 | private vietnamDate(timestamp: number) |  |

Exports: `SchedulesCronService` (22).

### edutrack_be/src/modules/schedules/schedules.controller.ts

[edutrack_be/src/modules/schedules/schedules.controller.ts](../src/modules/schedules/schedules.controller.ts) — 73 dòng.

Dependencies: `@nestjs/common`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `./dto/query-teacher-week-schedule.dto`, `./schedules.service`, `./schedule-conflicts.service`, `./schedules-cron.service`, `./dto/check-schedule.dto`.

**SchedulesController** (dòng 15) @Controller('schedules') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getReminderStatus | 24 | public getReminderStatus() | @Get('reminders/status') |
| checkFixed | 29 | public checkFixed(@CurrentUser() user: JwtUser, @Body() dto: CheckFixedScheduleDto) | @Post('conflicts/check-fixed') |
| checkTemporary | 34 | public checkTemporary(@CurrentUser() user: JwtUser, @Body() dto: CheckTemporaryScheduleDto) | @Post('conflicts/check-temporary') |
| availability | 47 | public availability(@CurrentUser() user: JwtUser, @Body() dto: ScheduleAvailabilityDto) | @Post('availability') |
| sourceSlots | 55 | public sourceSlots(@CurrentUser() user: JwtUser, @Query('classId') classId: string, @Query('date') date: string, @Query('ignoreOverrideId') ignoreId?: string) | @Get('source-slots') |
| getTeacherWeekSchedule | 65 | public getTeacherWeekSchedule(@CurrentUser() user: JwtUser, @Query() query: QueryTeacherWeekScheduleDto) | @Get('week') |

Exports: `SchedulesController` (15).

### edutrack_be/src/modules/schedules/schedules.module.ts

[edutrack_be/src/modules/schedules/schedules.module.ts](../src/modules/schedules/schedules.module.ts) — 38 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `../school-management/school-management.module`, `./schedules.controller`, `./schedules.service`, `./schedule-conflicts.service`, `./schedules-cron.service`, `./push-reminder-store.service`, `./schemas/push-reminder.schema`, `../users/schemas/user.schema`, `../school-management/schemas/class-session.schema`.

**SchedulesModule** (dòng 19) @Module({ imports: [ SchoolManagementModule, MongooseModule.forFeature([ { name: User.name, schema: UserSchema }, { name: ClassSession.name, schema: ClassSessionSchema }, { name: PushReminder.name, schema: PushReminderSchema }, ]), ], controllers: [SchedulesController], providers: [ SchedulesService, ScheduleConflictsService, SchedulesCronService, PushReminderStore, ], exports: [SchedulesService, ScheduleConflictsService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `SchedulesModule` (19).

### edutrack_be/src/modules/schedules/schedules.service.spec.ts

[edutrack_be/src/modules/schedules/schedules.service.spec.ts](../src/modules/schedules/schedules.service.spec.ts) — 354 dòng.

Dependencies: `mongoose`, `./schedules.service`, `../school-management/enums`.

Functions: `query(data: unknown): QueryStub` (dòng 17); `model(data: unknown): T` (dòng 28); `createService(classes: ScheduleModels[0], versions: ScheduleModels[1], overrides: ScheduleModels[2], sessions: ScheduleModels[3], attendance: ScheduleModels[4] = model([]), tuition: ScheduleModels[5] = model([]))` (dòng 51).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 5
type QueryStub = {
  sort: () => QueryStub;
  select: () => QueryStub;
  lean: () => QueryStub;
  exec: () => Promise<unknown>;
};
// line 12
type ModelData = {
  find?: unknown;
  findOne?: unknown;
};
// line 50
type ScheduleModels = ConstructorParameters<typeof SchedulesService>;
```

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 69: Teacher calendar source exclusion
- Dòng 70: moves only the selected fixed slot and returns original Vietnam time to both calendars
- Dòng 123: returns extra schedules for attendance even when the class has no fixed version
- Dòng 175: keeps one-on-one schedules distinct for attendance and billing
- Dòng 219: keeps standalone class sessions visible in attendance history
- Dòng 273: keeps standalone class sessions visible in the teacher week calendar
- Dòng 318: does not resurrect a revoked %s lesson after attendance was cleared

### edutrack_be/src/modules/schedules/schedules.service.ts

[edutrack_be/src/modules/schedules/schedules.service.ts](../src/modules/schedules/schedules.service.ts) — 1093 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `mongoose`, `../../common/utils/vietnam-time`, `../school-management/enums`, `../school-management/schemas/attendance.schema`, `../school-management/schemas/class.schema`, `../school-management/schemas/class-session.schema`, `../school-management/schemas/schedule-override.schema`, `../school-management/schemas/schedule-version.schema`, `../school-management/schemas/tuition-entry.schema`, `./dto/query-teacher-week-schedule.dto`.

**SchedulesService** (dòng 140) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getTeacherWeekSchedule | 157 | public getTeacherWeekSchedule(teacherId: string, query: QueryTeacherWeekScheduleDto = {}): Promise<TeacherWeekScheduleResponse> |  |
| getClassScheduleHistory | 267 | public getClassScheduleHistory(teacherId: string, classId: string): Promise<TeacherScheduleEventResponse[]> |  |
| findClassScheduleHistoryStartDate | 375 | private findClassScheduleHistoryStartDate(teacherId: Types.ObjectId, classId: Types.ObjectId, endDateExclusive: Date) |  |
| buildFixedEvents | 435 | private buildFixedEvents(days: TeacherScheduleDayResponse[], fixedSchedules: LeanScheduleVersion[], classMap: Map<string, LeanClass>, colorMap: Map<string, number>) |  |
| excludeRevokedTemporarySessions | 495 | private excludeRevokedTemporarySessions(teacherId: Types.ObjectId, events: TeacherScheduleEventResponse[], sessions: LeanClassSession[]) |  |
| attachSessionContent | 569 | private attachSessionContent(events: TeacherScheduleEventResponse[], sessions: LeanClassSession[]) |  |
| appendStandaloneClassSessions | 623 | private appendStandaloneClassSessions(events: TeacherScheduleEventResponse[], sessions: LeanClassSession[], classMap: Map<string, LeanClass>, colorMap: Map<string, number>) |  |
| mapSessionScheduleTypeToEventType | 680 | private mapSessionScheduleTypeToEventType(scheduleType?: ScheduleType): Exclude<TeacherScheduleEventType, 'cancel'> |  |
| applyTemporarySchedules | 702 | private applyTemporarySchedules(fixedEvents: TeacherScheduleEventResponse[], temporarySchedules: LeanScheduleOverride[], classMap: Map<string, LeanClass>, colorMap: Map<string, number>, weekStart: Date, weekEndExclusive: Date) |  |
| buildTemporaryEvent | 834 | private buildTemporaryEvent({ schedule, classroom, colorIndex, date, originalDate, type, }: { schedule: LeanScheduleOverride; classroom: LeanClass; colorIndex: number; date: string; originalDate?: string; type: TeacherScheduleEventType; }): TeacherScheduleEventResponse |  |
| findActiveSchedulesForDate | 876 | private findActiveSchedulesForDate(schedules: LeanScheduleVersion[], dayStart: Date, dayEnd: Date) |  |
| removeFixedEvents | 907 | private removeFixedEvents(events: TeacherScheduleEventResponse[], classId: string, date: string, startTime?: string, endTime?: string) |  |
| sortEvents | 937 | private sortEvents(events: TeacherScheduleEventResponse[]) |  |
| buildWeekDays | 949 | private buildWeekDays(weekStart: Date): TeacherScheduleDayResponse[] |  |
| buildDays | 953 | private buildDays(startDate: Date, endDateExclusive: Date): TeacherScheduleDayResponse[] |  |
| buildEmptyWeekResponse | 969 | private buildEmptyWeekResponse(weekStart: Date, days: TeacherScheduleDayResponse[]): TeacherWeekScheduleResponse |  |
| buildClassMap | 982 | private buildClassMap(classes: LeanClass[]) |  |
| buildColorMap | 988 | private buildColorMap(classes: LeanClass[]) |  |
| parseVietnamDateOnly | 997 | private parseVietnamDateOnly(value: string, label: string) |  |
| getCurrentVietnamDate | 1022 | private getCurrentVietnamDate() |  |
| getVietnamWeekStart | 1029 | private getVietnamWeekStart(date: Date) |  |
| getVietnamDayOfWeek | 1035 | private getVietnamDayOfWeek(date: Date) |  |
| toVietnamDateKey | 1042 | private toVietnamDateKey(date: Date) |  |
| isDateKeyInWeek | 1051 | private isDateKeyInWeek(dateKey: string, weekStart: Date, weekEndExclusive: Date) |  |
| addDays | 1061 | private addDays(date: Date, days: number) |  |
| buildSessionKey | 1065 | private buildSessionKey(classId: string, date: string, startTime: string, endTime: string) |  |
| toVietnamTime | 1074 | private toVietnamTime(time: string \| undefined, timeStorage?: 'utc' \| 'vietnam') |  |
| toObjectId | 1085 | private toObjectId(value: string, fieldName: string) |  |

Exports: `TeacherScheduleClassResponse` (47), `TeacherScheduleDayResponse` (55), `TeacherScheduleEventType` (60), `TeacherScheduleEventResponse` (63), `TeacherWeekScheduleResponse` (83), `SchedulesService` (140).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 47
export type TeacherScheduleClassResponse = {
  id: string;
  name: string;
  imageUrl: string;
  colorIndex: number;
  colorHex?: string;
};
// line 55
export type TeacherScheduleDayResponse = {
  date: string;
  dayOfWeek: number;
};
// line 60
export type TeacherScheduleEventType =
  'fixed' | 'extra' | 'one_on_one' | 'reschedule' | 'cancel' | 'manual';
// line 63
export type TeacherScheduleEventResponse = {
  id: string;
  classId: string;
  className: string;
  classImageUrl: string;
  colorIndex: number;
  colorHex?: string;
  date: string;
  dayOfWeek: number;
  startTime?: string;
  endTime?: string;
  type: TeacherScheduleEventType;
  reason?: string;
  originalDate?: string;
  originalStartTime?: string;
  originalEndTime?: string;
  topic?: string;
  content?: string;
};
// line 83
export type TeacherWeekScheduleResponse = {
  weekStart: string;
  weekEnd: string;
  days: TeacherScheduleDayResponse[];
  classes: TeacherScheduleClassResponse[];
  events: TeacherScheduleEventResponse[];
};
// line 91
type LeanClass = {
  _id: Types.ObjectId;
  name: string;
  imageUrl?: string;
  colorIndex?: number;
  colorHex?: string;
};
// line 99
type LeanScheduleVersion = {
  _id: Types.ObjectId;
  classId: Types.ObjectId;
  version: number;
  effectiveFrom: Date;
  effectiveTo?: Date | null;
  timeStorage?: 'utc' | 'vietnam';
  schedules?: Array<{
    dayOfWeek: number;
    startTime: string;
    endTime: string;
  }>;
};
// line 113
type LeanScheduleOverride = {
  _id: Types.ObjectId;
  classId: Types.ObjectId;
  action: ScheduleOverrideAction;
  originalDate?: Date;
  originalStartTime?: string;
  originalEndTime?: string;
  newDate?: Date;
  startTime?: string;
  endTime?: string;
  reason?: string;
  timeStorage?: 'utc' | 'vietnam';
};
// line 127
type LeanClassSession = {
  _id: Types.ObjectId;
  classId: Types.ObjectId;
  date: Date;
  startTime: string;
  endTime: string;
  timeStorage?: 'utc' | 'vietnam';
  scheduleType?: ScheduleType;
  status?: SessionStatus;
  topic?: string;
  content?: string;
};
```

### edutrack_be/src/modules/schedules/schemas/push-reminder.schema.ts

[edutrack_be/src/modules/schedules/schemas/push-reminder.schema.ts](../src/modules/schedules/schemas/push-reminder.schema.ts) — 26 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`.

**PushReminder** (dòng 5) @Schema({ collection: 'push_reminders', versionKey: false })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| _id | 7 | string | @Prop({ type: String, required: true }) |
| leaseToken | 10 | string | @Prop({ required: true }) |
| leaseUntil | 13 | Date | @Prop({ type: Date, required: true }) |
| sentAt | 16 | Date (optional) | @Prop({ type: Date }) |
| expiresAt | 19 | Date | @Prop({ type: Date, required: true }) |

Exports: `PushReminder` (5), `PushReminderDocument` (23), `PushReminderSchema` (24).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 23
export type PushReminderDocument = HydratedDocument<PushReminder>;
```

Indexes:

- Dòng 25: `PushReminderSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })`

### edutrack_be/src/modules/school-management/enums/attendance-status.enum.ts

[edutrack_be/src/modules/school-management/enums/attendance-status.enum.ts](../src/modules/school-management/enums/attendance-status.enum.ts) — 7 dòng.

Exports: `AttendanceStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum AttendanceStatus {
  Present = 'present',
  Absent = 'absent',
  Excused = 'excused',
  Late = 'late',
}
```

### edutrack_be/src/modules/school-management/enums/attendance-type.enum.ts

[edutrack_be/src/modules/school-management/enums/attendance-type.enum.ts](../src/modules/school-management/enums/attendance-type.enum.ts) — 5 dòng.

Exports: `AttendanceType` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum AttendanceType {
  Regular = 'regular',
  Makeup = 'makeup',
}
```

### edutrack_be/src/modules/school-management/enums/billing-status.enum.ts

[edutrack_be/src/modules/school-management/enums/billing-status.enum.ts](../src/modules/school-management/enums/billing-status.enum.ts) — 9 dòng.

Exports: `BillingStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum BillingStatus {
  Open = 'open',
  Warning = 'warning',
  Ready = 'ready',
  ClosedEarly = 'closed_early',
  Closed = 'closed',
  Paid = 'paid',
}
```

### edutrack_be/src/modules/school-management/enums/class-status.enum.ts

[edutrack_be/src/modules/school-management/enums/class-status.enum.ts](../src/modules/school-management/enums/class-status.enum.ts) — 6 dòng.

Exports: `ClassStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum ClassStatus {
  Active = 'active',
  Inactive = 'inactive',
  Archived = 'archived',
}
```

### edutrack_be/src/modules/school-management/enums/day-of-week.enum.ts

[edutrack_be/src/modules/school-management/enums/day-of-week.enum.ts](../src/modules/school-management/enums/day-of-week.enum.ts) — 12 dòng.

Exports: `DayOfWeek` (1), `DAY_OF_WEEK_VALUES` (11).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum DayOfWeek {
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
  Sunday = 7,
}
```

### edutrack_be/src/modules/school-management/enums/enrollment-status.enum.ts

[edutrack_be/src/modules/school-management/enums/enrollment-status.enum.ts](../src/modules/school-management/enums/enrollment-status.enum.ts) — 6 dòng.

Exports: `EnrollmentStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum EnrollmentStatus {
  Active = 'active',
  OnLeave = 'on_leave',
  Inactive = 'inactive',
}
```

### edutrack_be/src/modules/school-management/enums/gender.enum.ts

[edutrack_be/src/modules/school-management/enums/gender.enum.ts](../src/modules/school-management/enums/gender.enum.ts) — 6 dòng.

Exports: `Gender` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum Gender {
  Male = 'male',
  Female = 'female',
  Other = 'other',
}
```

### edutrack_be/src/modules/school-management/enums/notification-type.enum.ts

[edutrack_be/src/modules/school-management/enums/notification-type.enum.ts](../src/modules/school-management/enums/notification-type.enum.ts) — 6 dòng.

Exports: `NotificationType` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum NotificationType {
  TuitionWarning = 'tuition_warning',
  TuitionReady = 'tuition_ready',
  General = 'general',
}
```

### edutrack_be/src/modules/school-management/enums/payment-status.enum.ts

[edutrack_be/src/modules/school-management/enums/payment-status.enum.ts](../src/modules/school-management/enums/payment-status.enum.ts) — 7 dòng.

Exports: `PaymentStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum PaymentStatus {
  Unpaid = 'unpaid',
  PartiallyPaid = 'partially_paid',
  Paid = 'paid',
  Cancelled = 'cancelled',
}
```

### edutrack_be/src/modules/school-management/enums/receipt-pdf-status.enum.ts

[edutrack_be/src/modules/school-management/enums/receipt-pdf-status.enum.ts](../src/modules/school-management/enums/receipt-pdf-status.enum.ts) — 6 dòng.

Exports: `ReceiptPdfStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum ReceiptPdfStatus {
  Pending = 'pending',
  Generated = 'generated',
  Failed = 'failed',
}
```

### edutrack_be/src/modules/school-management/enums/receipt-reason.enum.ts

[edutrack_be/src/modules/school-management/enums/receipt-reason.enum.ts](../src/modules/school-management/enums/receipt-reason.enum.ts) — 5 dòng.

Exports: `ReceiptReason` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum ReceiptReason {
  CycleCompleted = 'cycle_completed',
  ManualEarly = 'manual_early',
}
```

### edutrack_be/src/modules/school-management/enums/receipt-scope.enum.ts

[edutrack_be/src/modules/school-management/enums/receipt-scope.enum.ts](../src/modules/school-management/enums/receipt-scope.enum.ts) — 5 dòng.

Exports: `ReceiptScope` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum ReceiptScope {
  Class = 'class',
  MultiClass = 'multi_class',
}
```

### edutrack_be/src/modules/school-management/enums/schedule-override-action.enum.ts

[edutrack_be/src/modules/school-management/enums/schedule-override-action.enum.ts](../src/modules/school-management/enums/schedule-override-action.enum.ts) — 7 dòng.

Exports: `ScheduleOverrideAction` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum ScheduleOverrideAction {
  Reschedule = 'reschedule',
  Cancel = 'cancel',
  Extra = 'extra',
  OneOnOne = 'one_on_one',
}
```

### edutrack_be/src/modules/school-management/enums/schedule-type.enum.ts

[edutrack_be/src/modules/school-management/enums/schedule-type.enum.ts](../src/modules/school-management/enums/schedule-type.enum.ts) — 8 dòng.

Exports: `ScheduleType` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum ScheduleType {
  Fixed = 'fixed',
  Temporary = 'temporary',
  Extra = 'extra',
  OneOnOne = 'one_on_one',
  Manual = 'manual',
}
```

### edutrack_be/src/modules/school-management/enums/session-status.enum.ts

[edutrack_be/src/modules/school-management/enums/session-status.enum.ts](../src/modules/school-management/enums/session-status.enum.ts) — 6 dòng.

Exports: `SessionStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum SessionStatus {
  Scheduled = 'scheduled',
  Completed = 'completed',
  Cancelled = 'cancelled',
}
```

### edutrack_be/src/modules/school-management/enums/student-status.enum.ts

[edutrack_be/src/modules/school-management/enums/student-status.enum.ts](../src/modules/school-management/enums/student-status.enum.ts) — 5 dòng.

Exports: `StudentStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum StudentStatus {
  Active = 'active',
  Inactive = 'inactive',
}
```

### edutrack_be/src/modules/school-management/enums/tuition-status.enum.ts

[edutrack_be/src/modules/school-management/enums/tuition-status.enum.ts](../src/modules/school-management/enums/tuition-status.enum.ts) — 6 dòng.

Exports: `TuitionStatus` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum TuitionStatus {
  Unbilled = 'unbilled',
  Billed = 'billed',
  Void = 'void',
}
```

### edutrack_be/src/modules/school-management/enums/tuition-type.enum.ts

[edutrack_be/src/modules/school-management/enums/tuition-type.enum.ts](../src/modules/school-management/enums/tuition-type.enum.ts) — 10 dòng.

Exports: `TuitionType` (1).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum TuitionType {
  Regular = 'regular',
  Makeup = 'makeup',
  Absence = 'absence',
  Extra = 'extra',
  OneOnOne = 'one_on_one',
  Discount = 'discount',
  Adjustment = 'adjustment',
}
```

### edutrack_be/src/modules/school-management/schemas/attendance.schema.ts

[edutrack_be/src/modules/school-management/schemas/attendance.schema.ts](../src/modules/school-management/schemas/attendance.schema.ts) — 96 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./class.schema`, `./class-session.schema`, `./student.schema`.

**Attendance** (dòng 9) @Schema({ collection: 'attendances', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 15 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| sessionId | 23 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: ClassSession.name, required: true, index: true, }) |
| classId | 31 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| studentId | 39 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Student.name, required: true, index: true, }) |
| status | 47 | AttendanceStatus | @Prop({ enum: AttendanceStatus, required: true, index: true, }) |
| attendanceType | 54 | AttendanceType | @Prop({ enum: AttendanceType, default: AttendanceType.Regular, index: true, }) |
| homeClassId | 61 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| makeupForSessionId | 67 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: ClassSession.name, }) |
| note | 73 | string | @Prop({ type: String, maxlength: 500, default: '' }) |
| isBilled | 76 | boolean | @Prop({ type: Boolean, default: false }) |

Exports: `Attendance` (9), `AttendanceDocument` (80), `AttendanceSchema` (81).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 80
export type AttendanceDocument = HydratedDocument<Attendance>;
```

Indexes:

- Dòng 83: `AttendanceSchema.index({ sessionId: 1, studentId: 1 }, { unique: true })`
- Dòng 84: `AttendanceSchema.index({ teacherId: 1, sessionId: 1, status: 1 })`
- Dòng 85: `AttendanceSchema.index({ teacherId: 1, studentId: 1, createdAt: -1 })`
- Dòng 86: `AttendanceSchema.index( { teacherId: 1, studentId: 1, makeupForSessionId: 1 }, { unique: true, partialFilterExpression: { attendanceType: AttendanceType.Makeup, makeupForSessionId: { $exists: true }, }, }, )`

### edutrack_be/src/modules/school-management/schemas/billing-cycle.schema.ts

[edutrack_be/src/modules/school-management/schemas/billing-cycle.schema.ts](../src/modules/school-management/schemas/billing-cycle.schema.ts) — 73 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./student.schema`.

**BillingCycle** (dòng 7) @Schema({ collection: 'billing_cycles', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 13 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| studentId | 21 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Student.name, required: true, index: true, }) |
| cycleNumber | 29 | number | @Prop({ required: true, min: 1 }) |
| targetSessionCount | 32 | number | @Prop({ required: true, default: 10, min: 1 }) |
| sessionCount | 35 | number | @Prop({ required: true, default: 0, min: 0 }) |
| warningSessionCount | 38 | number | @Prop({ required: true, default: 8, min: 1 }) |
| status | 41 | BillingStatus | @Prop({ enum: BillingStatus, default: BillingStatus.Open, index: true, }) |
| startedAt | 48 | Date | @Prop({ type: Date, required: true, default: Date.now }) |
| readyAt | 51 | Date (optional) | @Prop({ type: Date }) |
| closedAt | 54 | Date (optional) | @Prop({ type: Date }) |
| receiptId | 57 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Receipt', }) |

Exports: `BillingCycle` (7), `BillingCycleDocument` (64), `BillingCycleSchema` (65).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 64
export type BillingCycleDocument = HydratedDocument<BillingCycle>;
```

Indexes:

- Dòng 67: `BillingCycleSchema.index( { teacherId: 1, studentId: 1, cycleNumber: 1 }, { unique: true }, )`
- Dòng 71: `BillingCycleSchema.index({ teacherId: 1, studentId: 1, status: 1 })`
- Dòng 72: `BillingCycleSchema.index({ teacherId: 1, status: 1, updatedAt: -1 })`

### edutrack_be/src/modules/school-management/schemas/class-enrollment.schema.ts

[edutrack_be/src/modules/school-management/schemas/class-enrollment.schema.ts](../src/modules/school-management/schemas/class-enrollment.schema.ts) — 69 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./class.schema`, `./student.schema`.

**ClassEnrollment** (dòng 8) @Schema({ collection: 'class_enrollments', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 14 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| classId | 22 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| studentId | 30 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Student.name, required: true, index: true, }) |
| joinedAt | 38 | Date | @Prop({ type: Date, default: Date.now }) |
| leftAt | 41 | Date \| null (optional) | @Prop({ type: Date, default: null }) |
| status | 44 | EnrollmentStatus | @Prop({ enum: EnrollmentStatus, default: EnrollmentStatus.Active, index: true, }) |
| note | 51 | string (optional) | @Prop({ trim: true }) |

Exports: `ClassEnrollment` (8), `ClassEnrollmentDocument` (55), `ClassEnrollmentSchema` (56).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 55
export type ClassEnrollmentDocument = HydratedDocument<ClassEnrollment>;
```

Indexes:

- Dòng 59: `ClassEnrollmentSchema.index({ teacherId: 1, classId: 1, status: 1 })`
- Dòng 60: `ClassEnrollmentSchema.index({ teacherId: 1, studentId: 1, status: 1 })`
- Dòng 61: `ClassEnrollmentSchema.index({ teacherId: 1, classId: 1, studentId: 1 })`
- Dòng 62: `ClassEnrollmentSchema.index( { teacherId: 1, classId: 1, studentId: 1, status: 1 }, { unique: true, partialFilterExpression: { status: EnrollmentStatus.Active }, }, )`

### edutrack_be/src/modules/school-management/schemas/class-price-version.schema.ts

[edutrack_be/src/modules/school-management/schemas/class-price-version.schema.ts](../src/modules/school-management/schemas/class-price-version.schema.ts) — 56 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `./class.schema`.

**ClassPriceVersion** (dòng 11) @Schema({ collection: 'class_price_versions', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 17 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| classId | 25 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| effectiveFrom | 33 | Date | @Prop({ type: Date, required: true, index: true }) |
| regularPrice | 36 | number | @Prop({ required: true, min: 0, validate: integerMoneyValidator }) |
| makeupPrice | 39 | number | @Prop({ required: true, min: 0, validate: integerMoneyValidator }) |

Exports: `ClassPriceVersion` (11), `ClassPriceVersionDocument` (43), `ClassPriceVersionSchema` (44).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 43
export type ClassPriceVersionDocument = HydratedDocument<ClassPriceVersion>;
```

Indexes:

- Dòng 47: `ClassPriceVersionSchema.index( { teacherId: 1, classId: 1, effectiveFrom: 1 }, { unique: true }, )`
- Dòng 51: `ClassPriceVersionSchema.index({ teacherId: 1, classId: 1, effectiveFrom: -1, })`

### edutrack_be/src/modules/school-management/schemas/class-session.schema.ts

[edutrack_be/src/modules/school-management/schemas/class-session.schema.ts](../src/modules/school-management/schemas/class-session.schema.ts) — 100 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./class.schema`, `./schedule-override.schema`, `./schedule-version.schema`.

**ClassSession** (dòng 11) @Schema({ collection: 'class_sessions', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 17 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| classId | 25 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| sessionNumber | 33 | number (optional) | @Prop({ min: 1 }) |
| date | 36 | Date | @Prop({ type: Date, required: true, index: true }) |
| startTime | 39 | string | @Prop({ required: true, match: timePattern }) |
| endTime | 42 | string | @Prop({ required: true, match: timePattern }) |
| timeStorage | 45 | 'utc' \| 'vietnam' | @Prop({ enum: ['utc', 'vietnam'], default: 'utc' }) |
| scheduleVersionId | 48 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: ScheduleVersion.name, }) |
| scheduleOverrideId | 54 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: ScheduleOverride.name, }) |
| scheduleType | 60 | ScheduleType | @Prop({ enum: ScheduleType, required: true, index: true, }) |
| topic | 67 | string (optional) | @Prop({ trim: true }) |
| content | 70 | string (optional) | @Prop({ trim: true }) |
| status | 73 | SessionStatus | @Prop({ enum: SessionStatus, default: SessionStatus.Scheduled, index: true, }) |
| completedAt | 80 | Date (optional) | @Prop({ type: Date }) |
| sourceKey | 83 | string (optional) | @Prop({ trim: true }) |

Exports: `ClassSession` (11), `ClassSessionDocument` (87), `ClassSessionSchema` (88).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 87
export type ClassSessionDocument = HydratedDocument<ClassSession>;
```

Indexes:

- Dòng 90: `ClassSessionSchema.index({ teacherId: 1, classId: 1, date: 1 })`
- Dòng 91: `ClassSessionSchema.index({ teacherId: 1, date: 1, status: 1 })`
- Dòng 92: `ClassSessionSchema.index({ teacherId: 1, classId: 1, sessionNumber: 1 })`
- Dòng 93: `ClassSessionSchema.index( { teacherId: 1, classId: 1, sourceKey: 1 }, { unique: true, partialFilterExpression: { sourceKey: { $exists: true } }, }, )`

### edutrack_be/src/modules/school-management/schemas/class.schema.ts

[edutrack_be/src/modules/school-management/schemas/class.schema.ts](../src/modules/school-management/schemas/class.schema.ts) — 72 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`.

**Class** (dòng 11) @Schema({ collection: 'classes', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 17 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| name | 25 | string | @Prop({ required: true, trim: true }) |
| searchText | 28 | string | @Prop({ required: true, trim: true, select: false }) |
| description | 31 | string (optional) | @Prop({ trim: true }) |
| imageUrl | 34 | string (optional) | @Prop({ trim: true }) |
| colorIndex | 37 | number | @Prop({ default: 0, min: 0, max: 7 }) |
| colorHex | 40 | string (optional) | @Prop({ trim: true, lowercase: true, match: /^#([0-9a-f]{6})$/, }) |
| regularPrice | 47 | number | @Prop({ required: true, min: 0, validate: integerMoneyValidator }) |
| makeupPrice | 50 | number | @Prop({ required: true, min: 0, validate: integerMoneyValidator }) |
| priceEffectiveFrom | 53 | Date (optional) | @Prop({ type: Date }) |
| status | 56 | ClassStatus | @Prop({ enum: ClassStatus, default: ClassStatus.Active, index: true, }) |

Exports: `Class` (11), `ClassDocument` (64), `ClassSchema` (65).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 64
export type ClassDocument = HydratedDocument<Class>;
```

Indexes:

- Dòng 67: `ClassSchema.index({ teacherId: 1, status: 1 })`
- Dòng 68: `ClassSchema.index({ teacherId: 1, name: 1 })`
- Dòng 69: `ClassSchema.index({ teacherId: 1, searchText: 1 })`
- Dòng 70: `ClassSchema.index({ teacherId: 1, colorIndex: 1 })`
- Dòng 71: `ClassSchema.index({ teacherId: 1, colorHex: 1 })`

### edutrack_be/src/modules/school-management/schemas/exam-score.schema.ts

[edutrack_be/src/modules/school-management/schemas/exam-score.schema.ts](../src/modules/school-management/schemas/exam-score.schema.ts) — 66 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `./class.schema`, `./exam.schema`, `./student.schema`.

**ExamScore** (dòng 8) @Schema({ collection: 'exam_scores', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 14 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| examId | 22 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Exam.name, required: true, index: true, }) |
| classId | 30 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| studentId | 38 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Student.name, required: true, index: true, }) |
| score | 46 | number | @Prop({ required: true, min: 0 }) |
| note | 49 | string (optional) | @Prop({ trim: true }) |
| evidenceImages | 52 | string[] (optional) | @Prop({ type: [String], default: [] }) |
| deletedAt | 55 | Date (optional) | @Prop({ type: Date }) |

Exports: `ExamScore` (8), `ExamScoreDocument` (59), `ExamScoreSchema` (60).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 59
export type ExamScoreDocument = HydratedDocument<ExamScore>;
```

Indexes:

- Dòng 62: `ExamScoreSchema.index({ examId: 1, studentId: 1 }, { unique: true })`
- Dòng 63: `ExamScoreSchema.index({ teacherId: 1, studentId: 1, createdAt: -1 })`
- Dòng 64: `ExamScoreSchema.index({ teacherId: 1, examId: 1 })`
- Dòng 65: `ExamScoreSchema.index({ teacherId: 1, classId: 1, studentId: 1 })`

### edutrack_be/src/modules/school-management/schemas/exam.schema.ts

[edutrack_be/src/modules/school-management/schemas/exam.schema.ts](../src/modules/school-management/schemas/exam.schema.ts) — 63 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `./class.schema`, `./class-session.schema`.

**Exam** (dòng 7) @Schema({ collection: 'exams', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 13 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| classId | 21 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| sessionId | 29 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: ClassSession.name, }) |
| title | 35 | string | @Prop({ required: true, trim: true }) |
| testDate | 38 | Date | @Prop({ type: Date, required: true, index: true }) |
| maxScore | 41 | number | @Prop({ required: true, min: 0 }) |
| description | 44 | string (optional) | @Prop({ trim: true }) |
| fileUrl | 47 | string (optional) | @Prop({ trim: true }) |
| fileName | 50 | string (optional) | @Prop({ trim: true }) |
| deletedAt | 53 | Date (optional) | @Prop({ type: Date }) |

Exports: `Exam` (7), `ExamDocument` (57), `ExamSchema` (58).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 57
export type ExamDocument = HydratedDocument<Exam>;
```

Indexes:

- Dòng 60: `ExamSchema.index({ teacherId: 1, classId: 1, testDate: -1 })`
- Dòng 61: `ExamSchema.index({ teacherId: 1, testDate: -1 })`
- Dòng 62: `ExamSchema.index({ teacherId: 1, deletedAt: 1, testDate: -1 })`

### edutrack_be/src/modules/school-management/schemas/notification.schema.ts

[edutrack_be/src/modules/school-management/schemas/notification.schema.ts](../src/modules/school-management/schemas/notification.schema.ts) — 63 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./billing-cycle.schema`, `./student.schema`.

**Notification** (dòng 8) @Schema({ collection: 'notifications', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 14 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| studentId | 22 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Student.name, }) |
| billingCycleId | 28 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: BillingCycle.name, }) |
| type | 34 | NotificationType | @Prop({ enum: NotificationType, required: true, index: true, }) |
| title | 41 | string | @Prop({ required: true, trim: true }) |
| message | 44 | string | @Prop({ required: true, trim: true }) |
| dedupKey | 47 | string | @Prop({ required: true, trim: true }) |
| isRead | 50 | boolean | @Prop({ default: false, index: true }) |
| readAt | 53 | Date (optional) | @Prop({ type: Date }) |

Exports: `Notification` (8), `NotificationDocument` (57), `NotificationSchema` (58).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 57
export type NotificationDocument = HydratedDocument<Notification>;
```

Indexes:

- Dòng 60: `NotificationSchema.index({ teacherId: 1, isRead: 1, createdAt: -1 })`
- Dòng 61: `NotificationSchema.index({ teacherId: 1, type: 1, createdAt: -1 })`
- Dòng 62: `NotificationSchema.index({ teacherId: 1, dedupKey: 1 }, { unique: true })`

### edutrack_be/src/modules/school-management/schemas/receipt-template-snapshot.schema.ts

[edutrack_be/src/modules/school-management/schemas/receipt-template-snapshot.schema.ts](../src/modules/school-management/schemas/receipt-template-snapshot.schema.ts) — 27 dòng.

Dependencies: `@nestjs/mongoose`.

**ReceiptTemplateSnapshot** (dòng 3) @Schema({ _id: false, versionKey: false })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| id | 5 | string | @Prop({ required: true }) |
| name | 8 | string | @Prop({ required: true }) |
| version | 11 | number | @Prop({ required: true, min: 1 }) |
| revision | 14 | string | @Prop({ required: true }) |
| html | 17 | string | @Prop({ required: true }) |
| css | 20 | string | @Prop({ default: '' }) |

Exports: `ReceiptTemplateSnapshot` (3), `ReceiptTemplateSnapshotSchema` (24).

### edutrack_be/src/modules/school-management/schemas/receipt.schema.ts

[edutrack_be/src/modules/school-management/schemas/receipt.schema.ts](../src/modules/school-management/schemas/receipt.schema.ts) — 492 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./billing-cycle.schema`, `./class.schema`, `./class-session.schema`, `./exam.schema`, `./student.schema`, `./tuition-entry.schema`, `./receipt-template-snapshot.schema`.

**ReceiptStudentSnapshot** (dòng 29) @Schema({ _id: false, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentCode | 34 | string (optional) | @Prop({ trim: true }) |
| fullName | 37 | string | @Prop({ required: true, trim: true }) |
| phone | 40 | string (optional) | @Prop({ trim: true }) |
| parentName | 43 | string (optional) | @Prop({ trim: true }) |
| parentPhone | 46 | string (optional) | @Prop({ trim: true }) |

**ReceiptTeacherSnapshot** (dòng 54) @Schema({ _id: false, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| fullName | 59 | string | @Prop({ required: true, trim: true }) |
| email | 62 | string | @Prop({ required: true, trim: true }) |
| phone | 65 | string (optional) | @Prop({ trim: true }) |
| address | 68 | string (optional) | @Prop({ trim: true }) |
| avatarUrl | 71 | string (optional) | @Prop({ trim: true }) |
| bankAccountName | 74 | string (optional) | @Prop({ trim: true }) |
| bankAccountNumber | 77 | string (optional) | @Prop({ trim: true }) |
| bankName | 80 | string (optional) | @Prop({ trim: true }) |
| bankCode | 83 | string (optional) | @Prop({ trim: true }) |
| bankBin | 86 | string (optional) | @Prop({ trim: true }) |
| bankLogoUrl | 89 | string (optional) | @Prop({ trim: true }) |
| hasPaymentQr | 92 | boolean | @Prop({ default: false }) |

**ReceiptClassSnapshot** (dòng 100) @Schema({ _id: false, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| classId | 105 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| className | 111 | string | @Prop({ required: true, trim: true }) |
| colorHex | 114 | string (optional) | @Prop({ trim: true }) |
| regularPrice | 117 | number | @Prop({ required: true, validate: integerMoneyValidator }) |
| makeupPrice | 120 | number | @Prop({ required: true, validate: integerMoneyValidator }) |

**ReceiptSessionSnapshot** (dòng 127) @Schema({ _id: false, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| tuitionEntryId | 132 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: TuitionEntry.name, required: true, }) |
| attendanceId | 139 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Attendance', }) |
| sequence | 145 | number | @Prop({ required: true, min: 1 }) |
| sessionId | 148 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: ClassSession.name, }) |
| classId | 154 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| attendedClassId | 160 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| billingClassId | 166 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| makeupForClassId | 172 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| date | 178 | Date | @Prop({ type: Date, required: true }) |
| startTime | 181 | string (optional) | @Prop({ trim: true }) |
| endTime | 184 | string (optional) | @Prop({ trim: true }) |
| className | 187 | string | @Prop({ required: true, trim: true }) |
| attendedClassName | 190 | string (optional) | @Prop({ trim: true }) |
| billingClassName | 193 | string (optional) | @Prop({ trim: true }) |
| makeupForClassName | 196 | string (optional) | @Prop({ trim: true }) |
| classColorHex | 199 | string (optional) | @Prop({ trim: true }) |
| topic | 202 | string (optional) | @Prop({ trim: true }) |
| content | 205 | string (optional) | @Prop({ trim: true }) |
| attendanceStatus | 208 | AttendanceStatus | @Prop({ enum: AttendanceStatus, required: true, }) |
| scheduleType | 214 | ScheduleType (optional) | @Prop({ enum: ScheduleType, }) |
| tuitionType | 219 | TuitionType | @Prop({ enum: TuitionType, required: true }) |
| unitPrice | 222 | number | @Prop({ required: true, validate: integerMoneyValidator }) |
| amount | 225 | number | @Prop({ required: true, validate: integerMoneyValidator }) |
| note | 228 | string (optional) | @Prop({ trim: true }) |

**ReceiptExamSnapshot** (dòng 236) @Schema({ _id: false, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| examId | 241 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Exam.name, }) |
| examScoreId | 247 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'ExamScore', }) |
| classId | 253 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| className | 259 | string | @Prop({ required: true, trim: true }) |
| title | 262 | string | @Prop({ required: true, trim: true }) |
| date | 265 | Date | @Prop({ type: Date, required: true }) |
| score | 268 | number | @Prop({ required: true, min: 0 }) |
| maxScore | 271 | number | @Prop({ required: true, min: 0 }) |
| description | 274 | string (optional) | @Prop({ trim: true }) |
| note | 277 | string (optional) | @Prop({ trim: true }) |
| evidenceImages | 280 | string[] (optional) | @Prop({ type: [String], default: [] }) |
| teacherRemark | 283 | string (optional) | @Prop({ trim: true }) |

**Receipt** (dòng 290) @Schema({ collection: 'receipts', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 296 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| studentId | 304 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Student.name, required: true, index: true, }) |
| billingCycleId | 312 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: BillingCycle.name, required: true, index: true, }) |
| classId | 320 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| scopeType | 328 | ReceiptScope | @Prop({ enum: ReceiptScope, default: ReceiptScope.Class, index: true, }) |
| classIds | 335 | mongoose.Types.ObjectId[] | @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: Class.name }], default: [], }) |
| primaryClassId | 341 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, }) |
| receiptNumber | 347 | string | @Prop({ required: true, trim: true }) |
| issuedAt | 350 | Date | @Prop({ type: Date, required: true, default: Date.now, index: true }) |
| periodStart | 353 | Date | @Prop({ type: Date, required: true, index: true }) |
| periodEnd | 356 | Date | @Prop({ type: Date, required: true, index: true }) |
| dueDate | 359 | Date (optional) | @Prop({ type: Date }) |
| reason | 362 | ReceiptReason | @Prop({ enum: ReceiptReason, required: true, }) |
| teacherSnapshot | 368 | ReceiptTeacherSnapshot | @Prop({ type: ReceiptTeacherSnapshotSchema, required: true }) |
| classSnapshot | 371 | ReceiptClassSnapshot | @Prop({ type: ReceiptClassSnapshotSchema, required: true }) |
| classSnapshots | 374 | ReceiptClassSnapshot[] | @Prop({ type: [ReceiptClassSnapshotSchema], default: [] }) |
| studentSnapshot | 377 | ReceiptStudentSnapshot | @Prop({ type: ReceiptStudentSnapshotSchema, required: true }) |
| sessions | 380 | ReceiptSessionSnapshot[] | @Prop({ type: [ReceiptSessionSnapshotSchema], default: [] }) |
| exams | 383 | ReceiptExamSnapshot[] | @Prop({ type: [ReceiptExamSnapshotSchema], default: [] }) |
| lessonCount | 386 | number | @Prop({ required: true, min: 0 }) |
| subtotal | 389 | number | @Prop({ required: true, validate: integerMoneyValidator }) |
| discountAmount | 392 | number (optional) | @Prop({ default: 0, validate: integerMoneyValidator }) |
| adjustmentAmount | 395 | number (optional) | @Prop({ default: 0, validate: integerMoneyValidator }) |
| totalAmount | 398 | number | @Prop({ required: true, validate: integerMoneyValidator }) |
| paymentStatus | 401 | PaymentStatus | @Prop({ enum: PaymentStatus, default: PaymentStatus.Unpaid, index: true, }) |
| paidAmount | 408 | number (optional) | @Prop({ default: 0, validate: integerMoneyValidator }) |
| paidAt | 411 | Date (optional) | @Prop({ type: Date }) |
| note | 414 | string (optional) | @Prop({ trim: true }) |
| teacherComment | 417 | string (optional) | @Prop({ trim: true }) |
| strengthsComment | 420 | string (optional) | @Prop({ trim: true }) |
| improvementsComment | 423 | string (optional) | @Prop({ trim: true }) |
| generalComment | 426 | string (optional) | @Prop({ trim: true }) |
| paymentNote | 429 | string (optional) | @Prop({ trim: true }) |
| paymentProofUrl | 432 | string (optional) | @Prop({ trim: true }) |
| paymentProofPublicId | 435 | string (optional) | @Prop({ trim: true }) |
| paymentProofUploadedAt | 438 | Date (optional) | @Prop({ type: Date }) |
| htmlTemplateVersion | 441 | string | @Prop({ default: 'v1' }) |
| templateSnapshot | 444 | ReceiptTemplateSnapshot (optional) | @Prop({ type: ReceiptTemplateSnapshotSchema }) |
| renderSnapshot | 447 | Record<string, unknown> (optional) | @Prop({ type: mongoose.Schema.Types.Mixed }) |
| pdfStatus | 450 | ReceiptPdfStatus | @Prop({ enum: ReceiptPdfStatus, default: ReceiptPdfStatus.Pending, index: true, }) |
| pdfUrl | 457 | string (optional) | @Prop({ trim: true }) |
| pdfPublicId | 460 | string (optional) | @Prop({ trim: true }) |
| pdfGeneratedAt | 463 | Date (optional) | @Prop({ type: Date }) |
| pdfFailedReason | 466 | string (optional) | @Prop({ trim: true }) |

Exports: `ReceiptStudentSnapshot` (29), `ReceiptStudentSnapshotSchema` (50), `ReceiptTeacherSnapshot` (54), `ReceiptTeacherSnapshotSchema` (96), `ReceiptClassSnapshot` (100), `ReceiptClassSnapshotSchema` (124), `ReceiptSessionSnapshot` (127), `ReceiptSessionSnapshotSchema` (232), `ReceiptExamSnapshot` (236), `ReceiptExamSnapshotSchema` (287), `Receipt` (290), `ReceiptDocument` (470), `ReceiptSchema` (471).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 470
export type ReceiptDocument = HydratedDocument<Receipt>;
```

Indexes:

- Dòng 473: `ReceiptSchema.index({ teacherId: 1, receiptNumber: 1 }, { unique: true })`
- Dòng 474: `ReceiptSchema.index({ teacherId: 1, classId: 1, issuedAt: -1 })`
- Dòng 475: `ReceiptSchema.index({ teacherId: 1, classIds: 1, issuedAt: -1 })`
- Dòng 476: `ReceiptSchema.index({ teacherId: 1, studentId: 1, issuedAt: -1 })`
- Dòng 477: `ReceiptSchema.index({ teacherId: 1, scopeType: 1, issuedAt: -1 })`
- Dòng 478: `ReceiptSchema.index({ teacherId: 1, issuedAt: -1 })`
- Dòng 479: `ReceiptSchema.index({ teacherId: 1, paymentStatus: 1, issuedAt: -1 })`
- Dòng 480: `ReceiptSchema.index({ teacherId: 1, pdfStatus: 1, issuedAt: -1 })`
- Dòng 481: `ReceiptSchema.index( { teacherId: 1, billingCycleId: 1 }, { unique: true, partialFilterExpression: { paymentStatus: { $ne: PaymentStatus.Cancelled, }, }, }, )`

### edutrack_be/src/modules/school-management/schemas/schedule-override.schema.ts

[edutrack_be/src/modules/school-management/schemas/schedule-override.schema.ts](../src/modules/school-management/schemas/schedule-override.schema.ts) — 70 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./class.schema`.

**ScheduleOverride** (dòng 9) @Schema({ collection: 'schedule_overrides', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 15 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| classId | 23 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| originalDate | 31 | Date (optional) | @Prop({ type: Date }) |
| originalStartTime | 34 | string (optional) | @Prop({ match: timePattern }) |
| originalEndTime | 37 | string (optional) | @Prop({ match: timePattern }) |
| action | 40 | ScheduleOverrideAction | @Prop({ enum: ScheduleOverrideAction, required: true, index: true, }) |
| newDate | 47 | Date (optional) | @Prop({ type: Date }) |
| startTime | 50 | string (optional) | @Prop({ match: timePattern }) |
| endTime | 53 | string (optional) | @Prop({ match: timePattern }) |
| reason | 56 | string (optional) | @Prop({ trim: true }) |
| timeStorage | 59 | 'utc' \| 'vietnam' | @Prop({ enum: ['utc', 'vietnam'], default: 'utc' }) |

Exports: `ScheduleOverride` (9), `ScheduleOverrideDocument` (63), `ScheduleOverrideSchema` (64).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 63
export type ScheduleOverrideDocument = HydratedDocument<ScheduleOverride>;
```

Indexes:

- Dòng 67: `ScheduleOverrideSchema.index({ teacherId: 1, classId: 1, originalDate: 1 })`
- Dòng 68: `ScheduleOverrideSchema.index({ teacherId: 1, classId: 1, newDate: 1 })`
- Dòng 69: `ScheduleOverrideSchema.index({ teacherId: 1, action: 1, createdAt: -1 })`

### edutrack_be/src/modules/school-management/schemas/schedule-version.schema.ts

[edutrack_be/src/modules/school-management/schemas/schedule-version.schema.ts](../src/modules/school-management/schemas/schedule-version.schema.ts) — 83 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./class.schema`.

**ScheduleSlot** (dòng 9) @Schema({ _id: false, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| dayOfWeek | 14 | DayOfWeek | @Prop({ required: true, enum: DAY_OF_WEEK_VALUES, }) |
| startTime | 20 | string | @Prop({ required: true, match: timePattern }) |
| endTime | 23 | string | @Prop({ required: true, match: timePattern }) |

**ScheduleVersion** (dòng 29) @Schema({ collection: 'schedule_versions', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 35 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| classId | 43 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| version | 51 | number | @Prop({ required: true, min: 1 }) |
| effectiveFrom | 54 | Date | @Prop({ type: Date, required: true }) |
| effectiveTo | 57 | Date \| null (optional) | @Prop({ type: Date, default: null }) |
| schedules | 60 | ScheduleSlot[] | @Prop({ type: [ScheduleSlotSchema], default: [] }) |
| timeStorage | 63 | 'utc' \| 'vietnam' | @Prop({ enum: ['utc', 'vietnam'], default: 'utc' }) |

Exports: `ScheduleSlot` (9), `ScheduleSlotSchema` (27), `ScheduleVersion` (29), `ScheduleVersionDocument` (67), `ScheduleVersionSchema` (68).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 67
export type ScheduleVersionDocument = HydratedDocument<ScheduleVersion>;
```

Indexes:

- Dòng 71: `ScheduleVersionSchema.index( { teacherId: 1, classId: 1, version: 1 }, { unique: true }, )`
- Dòng 75: `ScheduleVersionSchema.index({ teacherId: 1, classId: 1, effectiveFrom: -1 })`
- Dòng 76: `ScheduleVersionSchema.index( { teacherId: 1, classId: 1, effectiveTo: 1 }, { unique: true, partialFilterExpression: { effectiveTo: null }, }, )`

### edutrack_be/src/modules/school-management/schemas/student.schema.ts

[edutrack_be/src/modules/school-management/schemas/student.schema.ts](../src/modules/school-management/schemas/student.schema.ts) — 89 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`.

**StudentParent** (dòng 6) @Schema({ _id: false, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| fullName | 11 | string (optional) | @Prop({ trim: true }) |
| phone | 14 | string (optional) | @Prop({ trim: true }) |
| relation | 17 | string (optional) | @Prop({ trim: true }) |
| note | 20 | string (optional) | @Prop({ trim: true }) |

**Student** (dòng 26) @Schema({ collection: 'students', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 32 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| studentCode | 40 | string | @Prop({ required: true, trim: true }) |
| fullName | 43 | string | @Prop({ required: true, trim: true }) |
| avatarUrl | 46 | string (optional) | @Prop({ trim: true }) |
| searchText | 49 | string | @Prop({ required: true, trim: true, select: false }) |
| dateOfBirth | 52 | Date (optional) | @Prop({ type: Date }) |
| gradeLevel | 55 | string (optional) | @Prop({ trim: true }) |
| gender | 58 | Gender (optional) | @Prop({ enum: Gender }) |
| phone | 61 | string (optional) | @Prop({ trim: true }) |
| parent | 64 | StudentParent (optional) | @Prop({ type: StudentParentSchema }) |
| address | 67 | string (optional) | @Prop({ trim: true }) |
| note | 70 | string (optional) | @Prop({ trim: true }) |
| status | 73 | StudentStatus | @Prop({ enum: StudentStatus, default: StudentStatus.Active, index: true, }) |

Exports: `StudentParent` (6), `StudentParentSchema` (24), `Student` (26), `StudentDocument` (81), `StudentSchema` (82).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 81
export type StudentDocument = HydratedDocument<Student>;
```

Indexes:

- Dòng 84: `StudentSchema.index({ teacherId: 1, studentCode: 1 }, { unique: true })`
- Dòng 85: `StudentSchema.index({ teacherId: 1, status: 1 })`
- Dòng 86: `StudentSchema.index({ teacherId: 1, gradeLevel: 1 })`
- Dòng 87: `StudentSchema.index({ teacherId: 1, fullName: 1 })`
- Dòng 88: `StudentSchema.index({ teacherId: 1, searchText: 1 })`

### edutrack_be/src/modules/school-management/schemas/tuition-entry.schema.ts

[edutrack_be/src/modules/school-management/schemas/tuition-entry.schema.ts](../src/modules/school-management/schemas/tuition-entry.schema.ts) — 159 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../../users/schemas/user.schema`, `../enums`, `./attendance.schema`, `./billing-cycle.schema`, `./class.schema`, `./class-session.schema`, `./student.schema`.

**TuitionEntry** (dòng 16) @Schema({ collection: 'tuition_entries', timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| teacherId | 22 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: User.name, required: true, index: true, }) |
| studentId | 30 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Student.name, required: true, index: true, }) |
| classId | 38 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, required: true, index: true, }) |
| attendedClassId | 46 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, index: true, }) |
| billingClassId | 53 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, index: true, }) |
| makeupForClassId | 60 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Class.name, index: true, }) |
| sessionId | 67 | mongoose.Types.ObjectId | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: ClassSession.name, required: true, index: true, }) |
| attendanceId | 75 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Attendance.name, }) |
| billingCycleId | 81 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: BillingCycle.name, }) |
| receiptId | 87 | mongoose.Types.ObjectId (optional) | @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Receipt', }) |
| type | 93 | TuitionType | @Prop({ enum: TuitionType, required: true, index: true, }) |
| amount | 100 | number | @Prop({ required: true, validate: integerMoneyValidator }) |
| classNameSnapshot | 103 | string | @Prop({ required: true, trim: true }) |
| sessionDate | 106 | Date | @Prop({ type: Date, required: true, index: true }) |
| sessionStartTime | 109 | string (optional) | @Prop({ trim: true }) |
| sessionEndTime | 112 | string (optional) | @Prop({ trim: true }) |
| topicSnapshot | 115 | string (optional) | @Prop({ trim: true }) |
| contentSnapshot | 118 | string (optional) | @Prop({ trim: true }) |
| status | 121 | TuitionStatus | @Prop({ enum: TuitionStatus, default: TuitionStatus.Unbilled, index: true, }) |
| note | 128 | string (optional) | @Prop({ trim: true }) |

Exports: `TuitionEntry` (16), `TuitionEntryDocument` (132), `TuitionEntrySchema` (133).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 132
export type TuitionEntryDocument = HydratedDocument<TuitionEntry>;
```

Indexes:

- Dòng 135: `TuitionEntrySchema.index( { attendanceId: 1 }, { unique: true, partialFilterExpression: { attendanceId: { $exists: true } }, }, )`
- Dòng 142: `TuitionEntrySchema.index({ teacherId: 1, studentId: 1, status: 1, createdAt: 1, })`
- Dòng 148: `TuitionEntrySchema.index({ teacherId: 1, billingCycleId: 1 })`
- Dòng 149: `TuitionEntrySchema.index({ teacherId: 1, receiptId: 1 })`
- Dòng 150: `TuitionEntrySchema.index({ teacherId: 1, studentId: 1, sessionDate: 1 })`
- Dòng 151: `TuitionEntrySchema.index({ teacherId: 1, status: 1, sessionDate: 1 })`
- Dòng 152: `TuitionEntrySchema.index({ teacherId: 1, studentId: 1, billingClassId: 1, status: 1, sessionDate: 1, })`

### edutrack_be/src/modules/school-management/school-management.module.ts

[edutrack_be/src/modules/school-management/school-management.module.ts](../src/modules/school-management/school-management.module.ts) — 56 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `./schemas`.

**SchoolManagementModule** (dòng 34) @Module({ imports: [ MongooseModule.forFeature([ { name: Student.name, schema: StudentSchema }, { name: Class.name, schema: ClassSchema }, { name: ClassEnrollment.name, schema: ClassEnrollmentSchema }, { name: ClassPriceVersion.name, schema: ClassPriceVersionSchema }, { name: ScheduleVersion.name, schema: ScheduleVersionSchema }, { name: ScheduleOverride.name, schema: ScheduleOverrideSchema }, { name: ClassSession.name, schema: ClassSessionSchema }, { name: Attendance.name, schema: AttendanceSchema }, { name: Exam.name, schema: ExamSchema }, { name: ExamScore.name, schema: ExamScoreSchema }, { name: TuitionEntry.name, schema: TuitionEntrySchema }, { name: BillingCycle.name, schema: BillingCycleSchema }, { name: Receipt.name, schema: ReceiptSchema }, { name: Notification.name, schema: NotificationSchema }, ]), ], exports: [MongooseModule], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `SchoolManagementModule` (34).

### edutrack_be/src/modules/students/dto/bulk-delete-students.dto.ts

[edutrack_be/src/modules/students/dto/bulk-delete-students.dto.ts](../src/modules/students/dto/bulk-delete-students.dto.ts) — 20 dòng.

Dependencies: `class-validator`, `./delete-student.dto`.

**BulkDeleteStudentsDto** (dòng 10)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentIds | 11 | string[] | @IsArray() @ArrayMinSize(1) @ArrayMaxSize(100) @IsMongoId({ each: true }) |
| mode | 17 | DeleteStudentMode | @IsEnum(DeleteStudentMode) |

Exports: `BulkDeleteStudentsDto` (10).

### edutrack_be/src/modules/students/dto/create-student.dto.ts

[edutrack_be/src/modules/students/dto/create-student.dto.ts](../src/modules/students/dto/create-student.dto.ts) — 86 dòng.

Dependencies: `class-transformer`, `class-validator`, `../../school-management/enums`.

**StudentParentDto** (dòng 13)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| fullName | 14 | string (optional) | @IsOptional() @IsString() @MaxLength(120) |
| phone | 19 | string (optional) | @IsOptional() @IsString() @MaxLength(24) |
| relation | 24 | string (optional) | @IsOptional() @IsString() @MaxLength(40) |
| note | 29 | string (optional) | @IsOptional() @IsString() @MaxLength(300) |

**CreateStudentDto** (dòng 35)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentCode | 36 | string (optional) | @IsOptional() @IsString() @MaxLength(40) |
| fullName | 41 | string | @IsString() @MaxLength(120) |
| gender | 45 | Gender | @IsEnum(Gender) |
| avatarUrl | 48 | string (optional) | @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(500) |
| dateOfBirth | 53 | string (optional) | @IsOptional() @IsDateString() |
| gradeLevel | 57 | string (optional) | @IsOptional() @IsString() @MaxLength(40) |
| phone | 62 | string (optional) | @IsOptional() @IsString() @MaxLength(24) |
| parent | 67 | StudentParentDto (optional) | @IsOptional() @ValidateNested() @Type(() => StudentParentDto) |
| address | 72 | string (optional) | @IsOptional() @IsString() @MaxLength(300) |
| note | 77 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |
| status | 82 | StudentStatus (optional) | @IsOptional() @IsEnum(StudentStatus) |

Exports: `StudentParentDto` (13), `CreateStudentDto` (35).

### edutrack_be/src/modules/students/dto/delete-student.dto.ts

[edutrack_be/src/modules/students/dto/delete-student.dto.ts](../src/modules/students/dto/delete-student.dto.ts) — 13 dòng.

Dependencies: `class-validator`.

**DeleteStudentDto** (dòng 8)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| mode | 9 | DeleteStudentMode (optional) | @IsOptional() @IsEnum(DeleteStudentMode) |

Exports: `DeleteStudentMode` (3), `DeleteStudentDto` (8).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
export enum DeleteStudentMode {
  Deactivate = 'deactivate',
  Delete = 'delete',
}
```

### edutrack_be/src/modules/students/dto/query-students.dto.ts

[edutrack_be/src/modules/students/dto/query-students.dto.ts](../src/modules/students/dto/query-students.dto.ts) — 60 dòng.

Dependencies: `class-transformer`, `class-validator`, `../../school-management/enums`.

**QueryStudentsDto** (dòng 25)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| search | 26 | string (optional) | @IsOptional() @IsString() |
| status | 30 | StudentStatus (optional) | @IsOptional() @IsEnum(StudentStatus) |
| gradeLevel | 34 | string (optional) | @IsOptional() @IsString() |
| sortBy | 38 | StudentSortField (optional) = 'fullName' | @IsOptional() @IsIn(STUDENT_SORT_FIELDS) |
| sortOrder | 42 | SortOrder (optional) = 'asc' | @IsOptional() @IsIn(SORT_ORDERS) |
| limit | 46 | number (optional) = 20 | @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(200) |
| offset | 53 | number (optional) = 0 | @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(100000) |

Exports: `STUDENT_SORT_FIELDS` (13), `SORT_ORDERS` (20), `StudentSortField` (22), `SortOrder` (23), `QueryStudentsDto` (25).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 22
export type StudentSortField = (typeof STUDENT_SORT_FIELDS)[number];
// line 23
export type SortOrder = (typeof SORT_ORDERS)[number];
```

### edutrack_be/src/modules/students/dto/update-student.dto.ts

[edutrack_be/src/modules/students/dto/update-student.dto.ts](../src/modules/students/dto/update-student.dto.ts) — 67 dòng.

Dependencies: `class-transformer`, `class-validator`, `../../school-management/enums`, `./create-student.dto`.

**UpdateStudentDto** (dòng 14)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| studentCode | 15 | string (optional) | @IsOptional() @IsString() @MaxLength(40) |
| fullName | 20 | string (optional) | @IsOptional() @IsString() @MaxLength(120) |
| gender | 25 | Gender (optional) | @IsOptional() @IsEnum(Gender) |
| avatarUrl | 29 | string (optional) | @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(500) |
| dateOfBirth | 34 | string (optional) | @IsOptional() @IsDateString() |
| gradeLevel | 38 | string (optional) | @IsOptional() @IsString() @MaxLength(40) |
| phone | 43 | string (optional) | @IsOptional() @IsString() @MaxLength(24) |
| parent | 48 | StudentParentDto (optional) | @IsOptional() @ValidateNested() @Type(() => StudentParentDto) |
| address | 53 | string (optional) | @IsOptional() @IsString() @MaxLength(300) |
| note | 58 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |
| status | 63 | StudentStatus (optional) | @IsOptional() @IsEnum(StudentStatus) |

Exports: `UpdateStudentDto` (14).

### edutrack_be/src/modules/students/students-pagination.spec.ts

[edutrack_be/src/modules/students/students-pagination.spec.ts](../src/modules/students/students-pagination.spec.ts) — 75 dòng.

Dependencies: `reflect-metadata`, `class-transformer`, `class-validator`, `mongoose`, `../school-management/enums`, `./dto/query-students.dto`, `./students.service`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 9: Student directory pagination
- Dòng 10: keeps legacy defaults and transforms a numeric offset
- Dòng 21: rejects invalid offset %s
- Dòng 31: scopes and paginates a %s sort with a deterministic tie breaker

### edutrack_be/src/modules/students/students.controller.ts

[edutrack_be/src/modules/students/students.controller.ts](../src/modules/students/students.controller.ts) — 147 dòng.

Dependencies: `@nestjs/common`, `@nestjs/platform-express`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `../cloudinary/cloudinary.service`, `./dto/bulk-delete-students.dto`, `./dto/create-student.dto`, `./dto/delete-student.dto`, `./dto/query-students.dto`, `./dto/update-student.dto`, `./students.service`, `express`.

**StudentsController** (dòng 34) @Controller('students') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| findAll | 42 | public findAll(@CurrentUser() user: JwtUser, @Query() query: QueryStudentsDto) | @Get() |
| downloadImportTemplate | 47 | public downloadImportTemplate(@Res({ passthrough: true }) response: Response): StreamableFile | @Get('import-template') |
| create | 68 | public create(@CurrentUser() user: JwtUser, @Body() dto: CreateStudentDto) | @Post() |
| importStudents | 75 | public importStudents(@CurrentUser() user: JwtUser, @UploadedFile() file?: StudentImportFile) | @Post('import') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: 2 * 1024 * 1024, }, }), ) |
| deleteMany | 94 | public deleteMany(@CurrentUser() user: JwtUser, @Body() dto: BulkDeleteStudentsDto) | @Post('bulk-delete') |
| update | 103 | public update(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Body() dto: UpdateStudentDto) | @Patch(':studentId') |
| delete | 118 | public delete(@CurrentUser() user: JwtUser, @Param('studentId') studentId: string, @Query() query: DeleteStudentDto) | @Delete(':studentId') |
| uploadAvatar | 127 | public uploadAvatar(@UploadedFile() file?: UploadImageFile) | @Post('avatar') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024, }, }), ) |

Exports: `StudentsController` (34).

### edutrack_be/src/modules/students/students.module.ts

[edutrack_be/src/modules/students/students.module.ts](../src/modules/students/students.module.ts) — 14 dòng.

Dependencies: `@nestjs/common`, `../cloudinary/cloudinary.module`, `../school-management/school-management.module`, `./students.controller`, `./students.service`.

**StudentsModule** (dòng 7) @Module({ imports: [SchoolManagementModule, CloudinaryModule], controllers: [StudentsController], providers: [StudentsService], exports: [StudentsService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `StudentsModule` (7).

### edutrack_be/src/modules/students/students.service.ts

[edutrack_be/src/modules/students/students.service.ts](../src/modules/students/students.service.ts) — 1889 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `crypto`, `zlib`, `mongoose`, `../school-management/enums`, `@nestjs/event-emitter`, `../school-management/schemas/student.schema`, `./dto/create-student.dto`, `./dto/delete-student.dto`, `./dto/query-students.dto`, `./dto/update-student.dto`, `../../common/utils/search-normalizer`.

**StudentsService** (dòng 208) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| create | 216 | public create(teacherId: string, dto: CreateStudentDto, session?: ClientSession) |  |
| findAll | 270 | public findAll(teacherId: string, query: QueryStudentsDto) |  |
| getImportTemplate | 316 | public getImportTemplate() |  |
| importFromTemplate | 329 | public importFromTemplate(teacherId: string, file: StudentImportFile): Promise<StudentImportResult> |  |
| update | 379 | public update(teacherId: string, studentId: string, dto: UpdateStudentDto) |  |
| delete | 576 | public delete(teacherId: string, studentId: string, mode: DeleteStudentMode = DeleteStudentMode.Deactivate) |  |
| deleteMany | 635 | public deleteMany(teacherId: string, studentIds: string[], mode: DeleteStudentMode): Promise<StudentBulkDeleteResult> |  |
| findByIdForTeacher | 710 | public findByIdForTeacher(teacherId: string, studentId: string \| Types.ObjectId, session?: ClientSession) |  |
| findByIdForTeacherOrThrow | 730 | public findByIdForTeacherOrThrow(teacherId: string, studentId: string \| Types.ObjectId, session?: ClientSession) |  |
| toStudentResponse | 748 | public toStudentResponse(student: StudentDocument): StudentResponse |  |
| buildSort | 766 | private buildSort(query: QueryStudentsDto): Record<string, 1 \| -1> |  |
| decodeImportFile | 782 | private decodeImportFile(file: StudentImportFile): string |  |
| parseImportRows | 811 | private parseImportRows(file: StudentImportFile): string[][] |  |
| parseXlsxRows | 829 | private parseXlsxRows(buffer: Buffer): string[][] |  |
| resolveFirstWorksheetPath | 861 | private resolveFirstWorksheetPath(workbookXml: string, relationshipsXml: string) |  |
| parseSharedStrings | 907 | private parseSharedStrings(sharedStringsXml: string) |  |
| parseXlsxWorksheetRows | 920 | private parseXlsxWorksheetRows(worksheetXml: string, sharedStrings: string[]): string[][] |  |
| parseXlsxCellValue | 976 | private parseXlsxCellValue(cellXml: string, cellAttributes: Map<string, string>, sharedStrings: string[]) |  |
| parseHtmlTableRows | 1001 | private parseHtmlTableRows(text: string): string[][] |  |
| collectRegexMatches | 1031 | private collectRegexMatches(value: string, regex: RegExp): string[] |  |
| parseDelimitedRows | 1046 | private parseDelimitedRows(text: string): string[][] |  |
| detectDelimiter | 1098 | private detectDelimiter(text: string): string |  |
| countChar | 1114 | private countChar(value: string, needle: string): number |  |
| resolveImportHeaders | 1118 | private resolveImportHeaders(headerRow: string[]): Map<StudentImportColumn, number> |  |
| parseStudentImportRow | 1151 | private parseStudentImportRow(row: string[], headers: Map<StudentImportColumn, number>): ParsedStudentRow |  |
| getImportCell | 1216 | private getImportCell(row: string[], headers: Map<StudentImportColumn, number>, column: StudentImportColumn) |  |
| parseImportGender | 1226 | private parseImportGender(value: string) |  |
| parseImportStudentStatus | 1244 | private parseImportStudentStatus(value: string) |  |
| parseImportAvatarUrl | 1258 | private parseImportAvatarUrl(value: string) |  |
| parseImportDate | 1272 | private parseImportDate(value: string) |  |
| formatValidDate | 1319 | private formatValidDate(year: number, month: number, day: number) |  |
| formatDateInput | 1333 | private formatDateInput(year: number, month: number, day: number) |  |
| normalizeOptionalCell | 1339 | private normalizeOptionalCell(value?: string) |  |
| normalizeImportHeader | 1345 | private normalizeImportHeader(value: string) |  |
| ensureMaxLength | 1351 | private ensureMaxLength(value: string \| undefined, maxLength: number, label: string) |  |
| getImportErrorMessage | 1361 | private getImportErrorMessage(error: unknown) |  |
| getStudentOperationErrorMessage | 1392 | private getStudentOperationErrorMessage(error: unknown) |  |
| buildXlsxTemplate | 1424 | private buildXlsxTemplate(rows: string[][]) |  |
| buildXlsxContentTypesXml | 1455 | private buildXlsxContentTypesXml() |  |
| buildXlsxRootRelationshipsXml | 1466 | private buildXlsxRootRelationshipsXml() |  |
| buildXlsxWorkbookXml | 1473 | private buildXlsxWorkbookXml() |  |
| buildXlsxWorkbookRelationshipsXml | 1482 | private buildXlsxWorkbookRelationshipsXml() |  |
| buildXlsxStylesXml | 1490 | private buildXlsxStylesXml() |  |
| buildXlsxWorksheetXml | 1522 | private buildXlsxWorksheetXml(rows: string[][]) |  |
| buildZipArchive | 1559 | private buildZipArchive(files: Array<{ buffer: Buffer; fileName: string }>) |  |
| readZipEntries | 1628 | private readZipEntries(buffer: Buffer): ZipEntryMap |  |
| findZipEndOfCentralDirectory | 1688 | private findZipEndOfCentralDirectory(buffer: Buffer) |  |
| getZipText | 1702 | private getZipText(entries: ZipEntryMap, fileName: string) |  |
| parseXmlAttributes | 1712 | private parseXmlAttributes(tag: string) |  |
| extractFirstXmlText | 1724 | private extractFirstXmlText(xml: string, tagName: string) |  |
| extractXmlTexts | 1728 | private extractXmlTexts(xml: string, tagName: string) |  |
| columnReferenceToIndex | 1743 | private columnReferenceToIndex(reference: string) |  |
| getColumnName | 1760 | private getColumnName(index: number) |  |
| toZipDosDateTime | 1773 | private toZipDosDateTime(value: Date) |  |
| crc32 | 1788 | private crc32(buffer: Buffer) |  |
| escapeXml | 1798 | private escapeXml(value: string) |  |
| decodeXmlText | 1807 | private decodeXmlText(value: string) |  |
| decodeHtmlCell | 1824 | private decodeHtmlCell(value: string) |  |
| buildStudentSearchText | 1828 | private buildStudentSearchText(student: StudentSearchInput) |  |
| resolveAvatarUrl | 1843 | private resolveAvatarUrl(gender: Gender, avatarUrl?: string) |  |
| cleanParent | 1853 | private cleanParent(parent?: CreateStudentDto['parent']) |  |
| generateStudentCode | 1868 | private generateStudentCode() |  |
| toObjectId | 1872 | private toObjectId(value: string, fieldName: string) |  |
| isDuplicateKeyError | 1880 | private isDuplicateKeyError(error: unknown) |  |

Exports: `StudentResponse` (113), `StudentImportError` (134), `StudentImportResult` (139), `StudentBulkDeleteError` (147), `StudentBulkDeleteResult` (153), `StudentImportFile` (162), `StudentsService` (208).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 80
type StudentImportColumn =
  | 'studentCode'
  | 'fullName'
  | 'gradeLevel'
  | 'gender'
  | 'avatarUrl'
  | 'dateOfBirth'
  | 'phone'
  | 'parentFullName'
  | 'parentPhone'
  | 'parentRelation'
  | 'parentNote'
  | 'address'
  | 'note'
  | 'status';
// line 113
export type StudentResponse = {
  id: string;
  teacherId: string;
  studentCode: string;
  fullName: string;
  avatarUrl?: string;
  dateOfBirth?: Date;
  gradeLevel?: string;
  gender?: Gender;
  phone?: string;
  parent?: {
    fullName?: string;
    phone?: string;
    relation?: string;
    note?: string;
  };
  address?: string;
  note?: string;
  status: StudentStatus;
};
// line 134
export type StudentImportError = {
  row: number;
  message: string;
};
// line 139
export type StudentImportResult = {
  totalRows: number;
  successCount: number;
  failedCount: number;
  createdStudents: StudentResponse[];
  errors: StudentImportError[];
};
// line 147
export type StudentBulkDeleteError = {
  studentId: string;
  studentName?: string;
  message: string;
};
// line 153
export type StudentBulkDeleteResult = {
  totalCount: number;
  successCount: number;
  failedCount: number;
  mode: DeleteStudentMode;
  affectedStudents: StudentResponse[];
  errors: StudentBulkDeleteError[];
};
// line 162
export type StudentImportFile = {
  buffer: Buffer;
  mimetype: string;
  originalname: string;
  size: number;
};
// line 169
type ZipEntryMap = Map<string, Buffer>;
// line 171
type ParsedStudentRow = {
  studentCode?: string;
  fullName: string;
  gradeLevel?: string;
  gender: Gender;
  avatarUrl?: string;
  dateOfBirth?: string;
  phone?: string;
  parent?: CreateStudentDto['parent'];
  address?: string;
  note?: string;
  status?: StudentStatus;
};
// line 185
type StudentSearchInput = {
  studentCode?: string;
  fullName?: string;
  gradeLevel?: string;
  phone?: string;
  parent?: {
    fullName?: string;
    phone?: string;
  };
};
// line 196
type StudentTextFilter = {
  $regex: string;
  $options: string;
};
// line 201
type StudentFilter = {
  teacherId: Types.ObjectId;
  status?: StudentStatus;
  gradeLevel?: StudentTextFilter;
  $or?: Array<Record<string, StudentTextFilter>>;
};
```

### edutrack_be/src/modules/users/bank-directory.service.spec.ts

[edutrack_be/src/modules/users/bank-directory.service.spec.ts](../src/modules/users/bank-directory.service.spec.ts) — 202 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `./bank-directory.service`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 7: BankDirectoryService
- Dòng 34: normalizes and sorts the VietQR bank directory
- Dòng 78: embeds a whitelisted VietQR CDN logo as a data URL
- Dòng 92: looks up an account holder with server-side credentials
- Dòng 131: rejects account lookup when credentials are not configured
- Dòng 146: logs the provider code and description when lookup is rejected
- Dòng 176: reports an unavailable VietQR plan instead of an invalid account

### edutrack_be/src/modules/users/bank-directory.service.ts

[edutrack_be/src/modules/users/bank-directory.service.ts](../src/modules/users/bank-directory.service.ts) — 370 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`.

**BankDirectoryService** (dòng 39) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 41 |  |  |
| bankCache | 42 | TimedCache<PaymentBank[]> (optional) |  |
| logoCache | 43 |  |  |
| getBanks | 47 | public getBanks() |  |
| findBank | 95 | public findBank(identifier?: string) |  |
| lookupAccount | 114 | public lookupAccount(bankBin: string, accountNumber: string): Promise<BankAccountLookup \| null> |  |
| getLogoDataUrl | 243 | public getLogoDataUrl(logoUrl?: string) |  |

Functions: `normalizeBank(value: unknown): PaymentBank \| null` (dòng 289); `isAllowedBankLogoUrl(value?: string): value is string` (dòng 316); `isRecord(value: unknown): value is Record<string, unknown>` (dòng 336); `stringValue(value: unknown)` (dòng 340); `maskAccountNumber(value: string)` (dòng 348); `quotedLogValue(value: string)` (dòng 354); `safeEndpoint(value: string)` (dòng 362).

Exports: `PaymentBank` (19), `BankAccountLookup` (29), `BankDirectoryService` (39).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 19
export type PaymentBank = {
  id: number;
  name: string;
  code: string;
  bin: string;
  shortName: string;
  logo: string;
  lookupSupported?: boolean;
};
// line 29
export type BankAccountLookup = {
  accountName: string;
  accountNumber: string;
};
// line 34
type TimedCache<T> = {
  expiresAt: number;
  value: T;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 55: `fetch(BANKS_API_URL, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(6000), })`
- Dòng 146: `fetch(lookupUrl, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'x-api-key': apiKey, 'x-client-id': clientId, }, body: JSON.stringify({ accountNumber,)`
- Dòng 255: `fetch(logoUrl, { headers: { Accept: 'image/png,image/jpeg,image/webp' }, signal: AbortSignal.timeout(6000), })`

### edutrack_be/src/modules/users/dto/change-password.dto.ts

[edutrack_be/src/modules/users/dto/change-password.dto.ts](../src/modules/users/dto/change-password.dto.ts) — 14 dòng.

Dependencies: `class-validator`.

**ChangePasswordDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| currentPassword | 4 | string | @IsString() @MinLength(8) @MaxLength(72) |
| newPassword | 9 | string | @IsString() @MinLength(8) @MaxLength(72) |

Exports: `ChangePasswordDto` (3).

### edutrack_be/src/modules/users/dto/lookup-bank-account.dto.ts

[edutrack_be/src/modules/users/dto/lookup-bank-account.dto.ts](../src/modules/users/dto/lookup-bank-account.dto.ts) — 16 dòng.

Dependencies: `class-validator`.

**LookupBankAccountDto** (dòng 3)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| bankBin | 4 | string | @IsString() @Matches(/^\d{6}$/, { message: 'Mã BIN ngân hàng không hợp lệ.', }) |
| accountNumber | 10 | string | @IsString() @Matches(/^\d{6,19}$/, { message: 'Số tài khoản phải gồm từ 6 đến 19 chữ số.', }) |

Exports: `LookupBankAccountDto` (3).

### edutrack_be/src/modules/users/dto/push-subscription.dto.spec.ts

[edutrack_be/src/modules/users/dto/push-subscription.dto.spec.ts](../src/modules/users/dto/push-subscription.dto.spec.ts) — 65 dòng.

Dependencies: `@nestjs/common`, `./push-subscription.dto`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 15: Push subscription DTOs
- Dòng 19: accepts browser PushSubscription JSON including null expirationTime
- Dòng 23: rejects invalid or injected subscription fields %#
- Dòng 35: rejects insecure or untrusted endpoint %s
- Dòng 49: accepts browser gateway %s
- Dòng 59: requires a device endpoint for a test request

### edutrack_be/src/modules/users/dto/push-subscription.dto.ts

[edutrack_be/src/modules/users/dto/push-subscription.dto.ts](../src/modules/users/dto/push-subscription.dto.ts) — 81 dòng.

Dependencies: `class-transformer`, `class-validator`.

**PushEndpointDto** (dòng 44)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| endpoint | 45 | string | @IsString() @MaxLength(4096) @IsUrl({ protocols: ['https'], require_protocol: true }) @ValidateBy({ name: 'supportedPushEndpoint', validator: { validate: isSupportedPushEndpoint, defaultMessage: () => 'Endpoint không thuộc dịch vụ Web Push được hỗ trợ.', }, }) |

**PushSubscriptionKeysDto** (dòng 59)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| p256dh | 60 | string | @IsString() @Matches(/^[A-Za-z0-9_-]{87}=?$/) |
| auth | 64 | string | @IsString() @Matches(/^[A-Za-z0-9_-]{22}(?:==)?$/) |

**PushSubscriptionDto** (dòng 69)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| keys | 70 | PushSubscriptionKeysDto | @IsDefined() @ValidateNested() @Type(() => PushSubscriptionKeysDto) |
| expirationTime | 76 | number \| null (optional) | @IsOptional() @IsNumber() @Min(0) |

Functions: `isSupportedPushEndpoint(value: unknown): boolean` (dòng 17).

Exports: `isSupportedPushEndpoint` (17), `PushEndpointDto` (44), `PushSubscriptionDto` (69).

### edutrack_be/src/modules/users/dto/update-profile.dto.ts

[edutrack_be/src/modules/users/dto/update-profile.dto.ts](../src/modules/users/dto/update-profile.dto.ts) — 60 dòng.

Dependencies: `class-validator`.

**UpdateProfileDto** (dòng 9)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| fullName | 10 | string (optional) | @IsOptional() @IsString() @MinLength(2) @MaxLength(100) |
| avatarUrl | 16 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |
| phone | 21 | string (optional) | @IsOptional() @IsString() @MaxLength(30) @Matches(/^[0-9+\-\s().]*$/, { message: 'Số điện thoại chỉ nên gồm số và ký tự +, -, khoảng trắng.', }) |
| address | 29 | string (optional) | @IsOptional() @IsString() @MaxLength(250) |
| bio | 34 | string (optional) | @IsOptional() @IsString() @MaxLength(500) |
| bankAccountName | 39 | string (optional) | @IsOptional() @IsString() @MaxLength(100) |
| bankAccountNumber | 44 | string (optional) | @IsOptional() @IsString() @MaxLength(50) @Matches(/^[0-9\s-]*$/, { message: 'Số tài khoản chỉ nên gồm số, khoảng trắng hoặc dấu gạch ngang.', }) |
| bankBin | 52 | string (optional) | @IsOptional() @IsString() @MaxLength(20) @Matches(/^$\|^[0-9]{6}$/, { message: 'Mã BIN ngân hàng không hợp lệ.', }) |

Exports: `UpdateProfileDto` (9).

### edutrack_be/src/modules/users/payment-qr.constants.ts

[edutrack_be/src/modules/users/payment-qr.constants.ts](../src/modules/users/payment-qr.constants.ts) — 5 dòng.

Exports: `PAYMENT_QR_INFO_NOT_FOUND_CODE` (1), `PAYMENT_QR_INFO_NOT_FOUND_MESSAGE` (3).

### edutrack_be/src/modules/users/schemas/user.schema.ts

[edutrack_be/src/modules/users/schemas/user.schema.ts](../src/modules/users/schemas/user.schema.ts) — 134 dòng.

Dependencies: `@nestjs/mongoose`, `mongoose`, `../types/push-device.type`.

**User** (dòng 9) @Schema({ timestamps: true, versionKey: false, })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| fullName | 14 | string | @Prop({ required: true, trim: true }) |
| avatarUrl | 17 | string (optional) | @Prop({ trim: true }) |
| phone | 20 | string (optional) | @Prop({ trim: true }) |
| address | 23 | string (optional) | @Prop({ trim: true }) |
| bio | 26 | string (optional) | @Prop({ trim: true, maxlength: 500 }) |
| bankAccountName | 29 | string (optional) | @Prop({ trim: true, maxlength: 100 }) |
| bankAccountNumber | 32 | string (optional) | @Prop({ trim: true, maxlength: 50 }) |
| bankName | 35 | string (optional) | @Prop({ trim: true, maxlength: 120 }) |
| bankCode | 38 | string (optional) | @Prop({ trim: true, maxlength: 30 }) |
| bankBin | 41 | string (optional) | @Prop({ trim: true, maxlength: 20 }) |
| bankLogoUrl | 44 | string (optional) | @Prop({ trim: true, maxlength: 500 }) |
| paymentQrImageData | 47 | Buffer (optional) | @Prop({ type: Buffer, select: false }) |
| paymentQrImageContentType | 50 | string (optional) | @Prop({ trim: true }) |
| paymentQrImageSize | 53 | number (optional) | @Prop({ min: 0 }) |
| paymentQrImageUpdatedAt | 56 | Date (optional) | @Prop({ type: Date }) |
| email | 59 | string | @Prop({ required: true, lowercase: true, trim: true, unique: true, }) |
| passwordHash | 67 | string | @Prop({ required: true, select: false }) |
| role | 70 | UserRole | @Prop({ enum: UserRole, default: UserRole.Teacher, }) |
| isEmailVerified | 76 | boolean | @Prop({ default: false }) |
| otpHash | 79 | string (optional) | @Prop({ select: false }) |
| otpExpiresAt | 82 | Date (optional) | @Prop({ type: Date, select: false }) |
| otpAttempts | 85 | number | @Prop({ default: 0, select: false }) |
| otpResendAvailableAt | 88 | Date (optional) | @Prop({ type: Date, select: false }) |
| emailVerificationExpiresAt | 91 | Date (optional) | @Prop({ type: Date, select: false }) |
| pendingPasswordHash | 94 | string (optional) | @Prop({ select: false }) |
| passwordResetOtpHash | 97 | string (optional) | @Prop({ select: false }) |
| passwordResetOtpExpiresAt | 100 | Date (optional) | @Prop({ type: Date, select: false }) |
| passwordResetOtpAttempts | 103 | number | @Prop({ default: 0, select: false }) |
| passwordResetOtpResendAvailableAt | 106 | Date (optional) | @Prop({ type: Date, select: false }) |
| refreshTokenHash | 109 | string (optional) | @Prop({ select: false }) |
| refreshTokenExpiresAt | 112 | Date (optional) | @Prop({ type: Date, select: false }) |
| lastLoginAt | 115 | Date (optional) | @Prop({ type: Date }) |
| recentMediaUrls | 118 | string[] | @Prop({ type: [String], default: [] }) |
| pushSubscriptions | 121 | StoredPushSubscription[] | @Prop({ type: [{ type: Object }], default: [], select: false }) |

Exports: `UserRole` (5), `User` (9), `UserDocument` (125), `UserSchema` (126).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 5
export enum UserRole {
  Teacher = 'teacher',
}
// line 125
export type UserDocument = HydratedDocument<User>;
```

Indexes:

- Dòng 127: `UserSchema.index( { emailVerificationExpiresAt: 1 }, { expireAfterSeconds: 0, partialFilterExpression: { isEmailVerified: false }, }, )`

### edutrack_be/src/modules/users/types/push-device.type.ts

[edutrack_be/src/modules/users/types/push-device.type.ts](../src/modules/users/types/push-device.type.ts) — 28 dòng.

Exports: `PushDeviceType` (1), `PushDeviceInfo` (8), `StoredPushSubscription` (15), `PushDeviceSummary` (23).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export enum PushDeviceType {
  Desktop = 'desktop',
  Mobile = 'mobile',
  Tablet = 'tablet',
  Unknown = 'unknown',
}
// line 8
export type PushDeviceInfo = {
  type: PushDeviceType;
  name: string;
  browser: string | null;
  os: string | null;
};
// line 15
export type StoredPushSubscription = {
  endpoint: string;
  keys?: { p256dh: string; auth: string };
  device?: PushDeviceInfo;
  registeredAt?: Date;
  lastSeenAt?: Date;
};
// line 23
export type PushDeviceSummary = PushDeviceInfo & {
  id: string;
  registeredAt: string | null;
  lastSeenAt: string | null;
};
```

### edutrack_be/src/modules/users/types/safe-user.type.ts

[edutrack_be/src/modules/users/types/safe-user.type.ts](../src/modules/users/types/safe-user.type.ts) — 24 dòng.

Dependencies: `../schemas/user.schema`.

Exports: `SafeUser` (3).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
export type SafeUser = {
  id: string;
  fullName: string;
  avatarUrl?: string;
  phone?: string;
  address?: string;
  bio?: string;
  bankAccountName?: string;
  bankAccountNumber?: string;
  bankName?: string;
  bankCode?: string;
  bankBin?: string;
  bankLogoUrl?: string;
  email: string;
  role: UserRole;
  isEmailVerified: boolean;
  hasPaymentQr: boolean;
  paymentQrImageContentType?: string;
  paymentQrImageSize?: number;
  paymentQrImageUpdatedAt?: string;
};
```

### edutrack_be/src/modules/users/users.controller.ts

[edutrack_be/src/modules/users/users.controller.ts](../src/modules/users/users.controller.ts) — 195 dòng.

Dependencies: `@nestjs/common`, `@nestjs/platform-express`, `express`, `../../common/decorators/current-user.decorator`, `../../common/types/authenticated-request.type`, `../auth/guards/jwt-auth.guard`, `../cloudinary/cloudinary.service`, `./dto/change-password.dto`, `./dto/lookup-bank-account.dto`, `./dto/update-profile.dto`, `./users.service`.

**UsersController** (dòng 37) @Controller('users') @UseGuards(JwtAuthGuard)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| getProfile | 45 | public getProfile(@CurrentUser() user: JwtUser) | @Get('me') |
| getBanks | 50 | public getBanks() | @Get('banks') |
| lookupBankAccount | 55 | public lookupBankAccount(@Body() dto: LookupBankAccountDto) | @Post('bank-account/lookup') |
| updateProfile | 60 | public updateProfile(@CurrentUser() user: JwtUser, @Body() dto: UpdateProfileDto) | @Patch('me') |
| changePassword | 65 | public changePassword(@CurrentUser() user: JwtUser, @Body() dto: ChangePasswordDto) | @Patch('me/password') |
| uploadTeacherAvatar | 70 | public uploadTeacherAvatar(@UploadedFile() file?: UploadImageFile) | @Post('me/avatar') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: TEACHER_AVATAR_MAX_SIZE_BYTES, }, }), ) |
| uploadPaymentQr | 89 | public uploadPaymentQr(@CurrentUser() user: JwtUser, @UploadedFile() file?: UploadImageFile, @Body('qrContent') qrContent?: string, @Body('allowUnrecognized') allowUnrecognized?: string) | @Post('me/payment-qr') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: PAYMENT_QR_MAX_SIZE_BYTES, }, }), ) |
| getPaymentQr | 130 | public getPaymentQr(@CurrentUser() user: JwtUser, @Res() response: Response) | @Get('me/payment-qr') |
| removePaymentQr | 140 | public removePaymentQr(@CurrentUser() user: JwtUser) | @Delete('me/payment-qr') |
| uploadMedia | 145 | public uploadMedia(@CurrentUser() user: JwtUser, @UploadedFile() file?: UploadImageFile) | @Post('me/media') @UseInterceptors( FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024, // 10MB }, }), ) |
| getMediaHistory | 163 | public getMediaHistory(@CurrentUser() user: JwtUser) | @Get('me/media') |
| assertImageFile | 168 | private assertImageFile(file: UploadImageFile \| undefined, options: { allowedMimeTypes?: Set<string>; maxSize: number; missingMessage: string; sizeMessage: string; typeMessage: string; }): asserts file is UploadImageFile |  |

Exports: `UsersController` (37).

### edutrack_be/src/modules/users/users.module.ts

[edutrack_be/src/modules/users/users.module.ts](../src/modules/users/users.module.ts) — 19 dòng.

Dependencies: `@nestjs/common`, `@nestjs/mongoose`, `../cloudinary/cloudinary.module`, `./bank-directory.service`, `./schemas/user.schema`, `./users.controller`, `./users.service`.

**UsersModule** (dòng 9) @Module({ imports: [ CloudinaryModule, MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]), ], controllers: [UsersController], providers: [BankDirectoryService, UsersService], exports: [BankDirectoryService, UsersService], })

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |

Exports: `UsersModule` (9).

### edutrack_be/src/modules/users/users.push.spec.ts

[edutrack_be/src/modules/users/users.push.spec.ts](../src/modules/users/users.push.spec.ts) — 87 dòng.

Dependencies: `./users.service`, `./schemas/user.schema`.

Functions: `createService()` (dòng 12).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 36: UsersService push subscription persistence
- Dòng 37: explicitly selects hidden push subscriptions without selecting auth secrets
- Dòng 47: upserts a device with an atomic replacement pipeline so renewed keys persist
- Dòng 60: removes only one owned endpoint atomically, preserving other devices
- Dòng 72: returns not found when the authenticated account no longer exists

### edutrack_be/src/modules/users/users.service.spec.ts

[edutrack_be/src/modules/users/users.service.spec.ts](../src/modules/users/users.service.spec.ts) — 281 dòng.

Dependencies: `@nestjs/common`, `./schemas/user.schema`, `./users.service`.

Functions: `createUser(overrides: Partial<MockUser> = {}): MockUser` (dòng 32); `createService(user: ReturnType<typeof createUser>)` (dòng 44).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 15
type MockUser = {
  _id: { toString: () => string };
  bankAccountName?: string;
  bankAccountNumber?: string;
  bankBin?: string;
  bankCode?: string;
  bankLogoUrl?: string;
  bankName?: string;
  email: string;
  fullName: string;
  isEmailVerified: boolean;
  paymentQrImageData?: Buffer;
  recentMediaUrls?: string[];
  role: UserRole;
  save: jest.MockedFunction<() => Promise<void>>;
};
```

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 79: UsersService payment QR
- Dòng 89: returns the verified account holder for a bank BIN and account number
- Dòng 111: rejects a bank account whose holder cannot be verified
- Dòng 129: updates bank metadata without replacing manually entered account fields
- Dòng 158: saves a recognized QR without requiring an account holder name
- Dòng 181: does not save before an unrecognized QR is confirmed
- Dòng 198: saves only the image after an unrecognized QR is confirmed
- Dòng 222: updates decoded bank metadata without requiring confirmation
- Dòng 247: UsersService media upload
- Dòng 248: uploads media and keeps up to 5 recent urls

### edutrack_be/src/modules/users/users.service.ts

[edutrack_be/src/modules/users/users.service.ts](../src/modules/users/users.service.ts) — 614 dòng.

Dependencies: `@nestjs/common`, `@nestjs/config`, `@nestjs/mongoose`, `bcrypt`, `node:crypto`, `mongoose`, `../cloudinary/cloudinary.service`, `./bank-directory.service`, `./dto/change-password.dto`, `./dto/lookup-bank-account.dto`, `./dto/push-subscription.dto`, `./types/push-device.type`, `./utils/push-device`, `./dto/update-profile.dto`, `./payment-qr.constants`, `./schemas/user.schema`, `./types/safe-user.type`, `./utils/vietqr-parser`.

**UsersService** (dòng 45) @Injectable()

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| logger | 47 |  |  |
| normalizeEmail | 56 | public normalizeEmail(email: string) |  |
| createTeacher | 60 | public createTeacher(input: CreateTeacherInput) |  |
| findByEmail | 70 | public findByEmail(email: string) |  |
| findByEmailWithSecrets | 74 | public findByEmailWithSecrets(email: string) |  |
| findByIdWithSecrets | 83 | public findByIdWithSecrets(id: string) |  |
| findById | 96 | public findById(id: string) |  |
| deleteById | 104 | public deleteById(id: string \| Types.ObjectId) |  |
| getProfile | 108 | public getProfile(userId: string) |  |
| getBanks | 114 | public getBanks() |  |
| lookupBankAccount | 118 | public lookupBankAccount(dto: LookupBankAccountDto) |  |
| updateProfile | 178 | public updateProfile(userId: string, dto: UpdateProfileDto) |  |
| changePassword | 238 | public changePassword(userId: string, dto: ChangePasswordDto) |  |
| updatePaymentQr | 269 | public updatePaymentQr(userId: string, file: UploadImageFile, qrContent?: string, allowUnrecognized = false) |  |
| getPaymentQr | 362 | public getPaymentQr(userId: string) |  |
| removePaymentQr | 388 | public removePaymentQr(userId: string) |  |
| uploadMedia | 415 | public uploadMedia(userId: string, file: UploadImageFile) |  |
| getMediaHistory | 437 | public getMediaHistory(userId: string) |  |
| getPushSubscriptions | 444 | public getPushSubscriptions(userId: string) |  |
| addPushSubscription | 454 | public addPushSubscription(userId: string, subscription: PushSubscriptionDto, device?: PushDeviceInfo) |  |
| removePushSubscription | 520 | public removePushSubscription(userId: string, endpoint: string) |  |
| toSafeUser | 532 | public toSafeUser(user: UserDocument): SafeUser |  |
| findByIdOrThrow | 558 | private findByIdOrThrow(userId: string) |  |
| assignPaymentBank | 568 | private assignPaymentBank(user: UserDocument, bank: PaymentBank \| null) |  |
| getPasswordSaltRounds | 575 | private getPasswordSaltRounds() |  |

Functions: `isValidQrAccountIdentifier(value?: string)` (dòng 580); `createPaymentQrTrace(rawValue?: string)` (dòng 584); `maskAccountNumber(value?: string)` (dòng 603).

Exports: `UsersService` (45).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 35
type CreateTeacherInput = {
  fullName: string;
  email: string;
  passwordHash: string;
  otpHash: string;
  otpExpiresAt: Date;
  otpResendAvailableAt: Date;
  emailVerificationExpiresAt: Date;
};
```

### edutrack_be/src/modules/users/utils/push-device.spec.ts

[edutrack_be/src/modules/users/utils/push-device.spec.ts](../src/modules/users/utils/push-device.spec.ts) — 131 dòng.

Dependencies: `../types/push-device.type`, `./push-device`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 13: Push device display metadata
- Dòng 14: describes %s without confusing compatible browser tokens
- Dòng 65: recognizes iPadOS desktop mode from the validated display hint
- Dòng 77: shows legacy devices honestly and never exposes transport credentials
- Dòng 103: deduplicates legacy endpoints, keeps richer metadata, and sorts latest registrations first

### edutrack_be/src/modules/users/utils/push-device.ts

[edutrack_be/src/modules/users/utils/push-device.ts](../src/modules/users/utils/push-device.ts) — 122 dòng.

Dependencies: `node:crypto`, `../types/push-device.type`.

Functions: `describePushDevice(userAgent: string, deviceType?: PushDeviceType): PushDeviceInfo` (dòng 14); `isoDate(value: unknown): string \| null` (dòng 86); `summarizePushDevices(subscriptions: StoredPushSubscription[]): PushDeviceSummary[]` (dòng 92).

Exports: `pushDeviceId` (9), `describePushDevice` (14), `summarizePushDevices` (92).

### edutrack_be/src/modules/users/utils/vietqr-parser.spec.ts

[edutrack_be/src/modules/users/utils/vietqr-parser.spec.ts](../src/modules/users/utils/vietqr-parser.spec.ts) — 66 dòng.

Dependencies: `./vietqr-parser`.

Functions: `tlv(id: string, value: string)` (dòng 3).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 7: parseVietQrPaymentInfo
- Dòng 8: extracts the bank BIN and account number from a VietQR payload
- Dòng 21: extracts bank information from a VietQR quick link
- Dòng 33: extracts an account holder name embedded in a VietQR payload
- Dòng 50: extracts an account holder name from a VietQR quick link
- Dòng 62: ignores QR values that are not VietQR payment data

### edutrack_be/src/modules/users/utils/vietqr-parser.ts

[edutrack_be/src/modules/users/utils/vietqr-parser.ts](../src/modules/users/utils/vietqr-parser.ts) — 137 dòng.

Functions: `parseVietQrPaymentInfo(rawValue?: string): VietQrPaymentInfo \| null` (dòng 16); `parseVietQrQuickLink(value: string): VietQrPaymentInfo \| null` (dòng 67); `normalizeAccountName(value?: string)` (dòng 101); `parseTlv(value: string)` (dòng 107); `findField(fields: TlvField[], id: string)` (dòng 134).

Exports: `VietQrPaymentInfo` (4), `parseVietQrPaymentInfo` (16).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 4
export type VietQrPaymentInfo = {
  accountName?: string;
  accountNumber?: string;
  bankBin?: string;
  bankIdentifier?: string;
};
// line 11
type TlvField = {
  id: string;
  value: string;
};
```

### edutrack_be/test/app.e2e-spec.ts

[edutrack_be/test/app.e2e-spec.ts](../test/app.e2e-spec.ts) — 30 dòng.

Dependencies: `@nestjs/testing`, `@nestjs/common`, `supertest`, `supertest/types`, `./../src/app.module`.

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 20: `request(app.getHttpServer())`

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 7: AppController (e2e)
- Dòng 19: / (GET)

### edutrack_be/test/class-price-delete.integration-spec.ts

[edutrack_be/test/class-price-delete.integration-spec.ts](../test/class-price-delete.integration-spec.ts) — 202 dòng.

Dependencies: `node:crypto`, `@nestjs/common`, `mongoose`, `../src/modules/classes/classes.service`, `../src/modules/school-management/schemas`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 24: Class price deletion with real isolated MongoDB
- Dòng 100: removes the wrong version, restores the class, preserves money snapshots and allows re-entry
- Dòng 152: keeps a later class price when removing an intermediate version and protects the initial price
- Dòng 181: restores the removed version after a failed class update on standalone MongoDB

### edutrack_be/test/dashboard-revenue.integration-spec.ts

[edutrack_be/test/dashboard-revenue.integration-spec.ts](../test/dashboard-revenue.integration-spec.ts) — 335 dòng.

Dependencies: `node:crypto`, `mongoose`, `../src/modules/school-management/enums`, `../src/modules/school-management/schemas`, `../src/modules/dashboard/dashboard-revenue`.

Functions: `legacySummary(rows: TestReceipt[])` (dòng 37).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 24
type TestReceipt = {
  _id: Types.ObjectId;
  teacherId: Types.ObjectId;
  receiptNumber: string;
  paymentStatus: PaymentStatus;
  totalAmount?: number;
  paidAmount?: number;
  issuedAt?: Date;
  paidAt?: Date;
};
```

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 96: Dashboard revenue aggregation with isolated real MongoDB
- Dòng 137: matches legacy money/date rules while excluding cancelled receipts and other teachers
- Dòng 213: returns a fixed set of summaries rather than 1500 historical receipt documents
- Dòng 241: filters historic years, includes collection-only years and groups all years with Vietnam boundaries
- Dòng 325: returns zero amounts and all twelve empty months for a teacher without receipts

### edutrack_be/test/push-storage.integration-spec.ts

[edutrack_be/test/push-storage.integration-spec.ts](../test/push-storage.integration-spec.ts) — 295 dòng.

Dependencies: `node:crypto`, `@nestjs/common`, `@nestjs/config`, `mongoose`, `../src/modules/cloudinary/cloudinary.service`, `../src/modules/schedules/push-reminder-store.service`, `../src/modules/schedules/schemas/push-reminder.schema`, `../src/modules/users/bank-directory.service`, `../src/modules/users/dto/push-subscription.dto`, `../src/modules/users/schemas/user.schema`, `../src/modules/users/users.service`, `../src/modules/users/types/push-device.type`, `../src/modules/users/utils/push-device`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 32: Push storage integration against isolated local MongoDB
- Dòng 89: reads select:false subscriptions explicitly while profile and auth reads stay private
- Dòng 105: preserves concurrent devices and replaces rotated keys without duplicate endpoints
- Dòng 136: persists device metadata and preserves its registration date on key rotation
- Dòng 170: deduplicates old records and removes only the requested endpoint amid another registration
- Dòng 190: scopes endpoint mutation to the selected user and rejects unknown users
- Dòng 217: grants exactly one lease under concurrent duplicate-key upserts
- Dòng 231: allows lease takeover after expiry and fences completion from the old worker
- Dòng 252: releases failed delivery for retry and preserves accepted delivery across a fresh connection
- Dòng 282: creates the MongoDB retention index for reminder markers

### edutrack_be/test/schedule-revoke.integration-spec.ts

[edutrack_be/test/schedule-revoke.integration-spec.ts](../test/schedule-revoke.integration-spec.ts) — 502 dòng.

Dependencies: `node:crypto`, `@nestjs/common`, `mongoose`, `../src/modules/classes/classes.service`, `../src/modules/schedules/schedule-conflicts.service`, `../src/modules/schedules/schedules.service`, `../src/modules/school-management/enums`, `../src/modules/school-management/schemas`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 50: Class schedule lifecycle with real isolated MongoDB
- Dòng 157: blocks partial clearing, then removes a fully cleared lesson from the week, history and attendance sheet after withdrawal
- Dòng 248: repairs already withdrawn legacy lessons while preserving actual attendance, billed tuition and manual lessons
- Dòng 322: restores only the original fixed slot when an unattended move is withdrawn
- Dòng 382: resumes a suspended schedule using the %s choice without changing past versions
- Dòng 452: rejects a changed resume with an invalid date or a conflicting recurring slot without reopening the old version

### edutrack_be/test/schedule-ui-smoke.cjs

[edutrack_be/test/schedule-ui-smoke.cjs](../test/schedule-ui-smoke.cjs) — 129 dòng.

Functions: `main()` (dòng 6).

### edutrack_fe/app/(auth)/forgot-password/page.tsx

[edutrack_fe/app/(auth)/forgot-password/page.tsx](../../edutrack_fe/app/(auth)/forgot-password/page.tsx) — 38 dòng.

Dependencies: `lucide-react`, `@/components/auth/auth-shell`, `@/components/auth/forgot-password-form`.

Functions: `ForgotPasswordPage()` (dòng 26).

Exports: `ForgotPasswordPage` (26).

### edutrack_fe/app/(auth)/login/page.tsx

[edutrack_fe/app/(auth)/login/page.tsx](../../edutrack_fe/app/(auth)/login/page.tsx) — 15 dòng.

Dependencies: `@/components/auth/auth-shell`, `@/components/auth/login-form`.

Functions: `LoginPage()` (dòng 4).

Exports: `LoginPage` (4).

### edutrack_fe/app/(auth)/register/page.tsx

[edutrack_fe/app/(auth)/register/page.tsx](../../edutrack_fe/app/(auth)/register/page.tsx) — 15 dòng.

Dependencies: `@/components/auth/auth-shell`, `@/components/auth/register-form`.

Functions: `RegisterPage()` (dòng 4).

Exports: `RegisterPage` (4).

### edutrack_fe/app/(auth)/verify-otp/page.tsx

[edutrack_fe/app/(auth)/verify-otp/page.tsx](../../edutrack_fe/app/(auth)/verify-otp/page.tsx) — 26 dòng.

Dependencies: `@/components/auth/auth-shell`, `@/components/auth/verify-otp-form`.

Functions: `VerifyOtpPage({ searchParams, }: VerifyOtpPageProps)` (dòng 10).

Exports: `VerifyOtpPage` (10).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 4
type VerifyOtpPageProps = {
  searchParams: Promise<{
    email?: string | string[];
  }>;
};
```

### edutrack_fe/app/(dashboard)/classes/[classId]/page.tsx

[edutrack_fe/app/(dashboard)/classes/[classId]/page.tsx](../../edutrack_fe/app/(dashboard)/classes/[classId]/page.tsx) — 10 dòng.

Dependencies: `@/components/classes/classroom-detail-page`.

Functions: `ClassDetailRoute({ params, }: PageProps<"/classes/[classId]">)` (dòng 3).

Exports: `ClassDetailRoute` (3).

### edutrack_fe/app/(dashboard)/classes/page.tsx

[edutrack_fe/app/(dashboard)/classes/page.tsx](../../edutrack_fe/app/(dashboard)/classes/page.tsx) — 6 dòng.

Dependencies: `@/components/classes/classrooms-page`.

Functions: `ClassesPage()` (dòng 3).

Exports: `ClassesPage` (3).

### edutrack_fe/app/(dashboard)/dashboard/page.tsx

[edutrack_fe/app/(dashboard)/dashboard/page.tsx](../../edutrack_fe/app/(dashboard)/dashboard/page.tsx) — 6 dòng.

Dependencies: `@/components/dashboard/dashboard-overview`.

Functions: `DashboardPage()` (dòng 3).

Exports: `DashboardPage` (3).

### edutrack_fe/app/(dashboard)/layout.tsx

[edutrack_fe/app/(dashboard)/layout.tsx](../../edutrack_fe/app/(dashboard)/layout.tsx) — 19 dòng.

Dependencies: `react`, `next`, `@/components/layout/dashboard-shell`.

Functions: `DashboardGroupLayout({ children, }: { children: ReactNode; })` (dòng 12).

Exports: `metadata` (5), `DashboardGroupLayout` (12).

### edutrack_fe/app/(dashboard)/notifications/page.tsx

[edutrack_fe/app/(dashboard)/notifications/page.tsx](../../edutrack_fe/app/(dashboard)/notifications/page.tsx) — 27 dòng.

Dependencies: `lucide-react`, `@/components/notifications/push-notification-panel`.

Functions: `NotificationsPage()` (dòng 4).

Exports: `NotificationsPage` (4).

### edutrack_fe/app/(dashboard)/profile/page.tsx

[edutrack_fe/app/(dashboard)/profile/page.tsx](../../edutrack_fe/app/(dashboard)/profile/page.tsx) — 6 dòng.

Dependencies: `@/components/profile/profile-page`.

Functions: `ProfileRoute()` (dòng 3).

Exports: `ProfileRoute` (3).

### edutrack_fe/app/(dashboard)/schedule/page.tsx

[edutrack_fe/app/(dashboard)/schedule/page.tsx](../../edutrack_fe/app/(dashboard)/schedule/page.tsx) — 6 dòng.

Dependencies: `@/components/schedule/teacher-schedule-calendar`.

Functions: `SchedulePage()` (dòng 3).

Exports: `SchedulePage` (3).

### edutrack_fe/app/(dashboard)/settings/invoice-template/layout.tsx

[edutrack_fe/app/(dashboard)/settings/invoice-template/layout.tsx](../../edutrack_fe/app/(dashboard)/settings/invoice-template/layout.tsx) — 11 dòng.

Dependencies: `grapesjs/dist/css/grapes.min.css`, `react`.

Functions: `InvoiceTemplateLayout({ children, }: { children: ReactNode; })` (dòng 4).

Exports: `InvoiceTemplateLayout` (4).

### edutrack_fe/app/(dashboard)/settings/invoice-template/page.tsx

[edutrack_fe/app/(dashboard)/settings/invoice-template/page.tsx](../../edutrack_fe/app/(dashboard)/settings/invoice-template/page.tsx) — 6 dòng.

Dependencies: `@/components/invoice-designer/invoice-designer-loader`.

Functions: `InvoiceTemplatePage()` (dòng 3).

Exports: `InvoiceTemplatePage` (3).

### edutrack_fe/app/(dashboard)/students/page.tsx

[edutrack_fe/app/(dashboard)/students/page.tsx](../../edutrack_fe/app/(dashboard)/students/page.tsx) — 6 dòng.

Dependencies: `@/components/students/student-directory`.

Functions: `StudentsPage()` (dòng 3).

Exports: `StudentsPage` (3).

### edutrack_fe/app/(dashboard)/upload/page.tsx

[edutrack_fe/app/(dashboard)/upload/page.tsx](../../edutrack_fe/app/(dashboard)/upload/page.tsx) — 11 dòng.

Dependencies: `next`, `./upload-page-content`.

Functions: `UploadPage()` (dòng 8).

Exports: `metadata` (4), `UploadPage` (8).

### edutrack_fe/app/(dashboard)/upload/upload-page-content.tsx

[edutrack_fe/app/(dashboard)/upload/upload-page-content.tsx](../../edutrack_fe/app/(dashboard)/upload/upload-page-content.tsx) — 121 dòng.

Dependencies: `react`, `@/components/media/media-upload-board`, `@/components/media/media-history`, `lucide-react`.

Functions: `UploadPageContent()` (dòng 9).

Exports: `UploadPageContent` (9).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 37: `fetch(url)`

### edutrack_fe/app/(public)/about/page.tsx

[edutrack_fe/app/(public)/about/page.tsx](../../edutrack_fe/app/(public)/about/page.tsx) — 34 dòng.

Dependencies: `next`, `next/link`, `@/components/public/information-page`.

Functions: `AboutPage()` (dòng 10).

Exports: `metadata` (5), `AboutPage` (10).

### edutrack_fe/app/(public)/layout.tsx

[edutrack_fe/app/(public)/layout.tsx](../../edutrack_fe/app/(public)/layout.tsx) — 45 dòng.

Dependencies: `next/link`, `react`.

Functions: `PublicLayout({ children }: { children: ReactNode })` (dòng 10).

Exports: `PublicLayout` (10).

### edutrack_fe/app/(public)/privacy/page.tsx

[edutrack_fe/app/(public)/privacy/page.tsx](../../edutrack_fe/app/(public)/privacy/page.tsx) — 39 dòng.

Dependencies: `next`, `@/components/public/information-page`.

Functions: `PrivacyPage()` (dòng 9).

Exports: `metadata` (4), `PrivacyPage` (9).

### edutrack_fe/app/(public)/terms/page.tsx

[edutrack_fe/app/(public)/terms/page.tsx](../../edutrack_fe/app/(public)/terms/page.tsx) — 34 dòng.

Dependencies: `next`, `next/link`, `@/components/public/information-page`.

Functions: `TermsPage()` (dòng 10).

Exports: `metadata` (5), `TermsPage` (10).

### edutrack_fe/app/layout.tsx

[edutrack_fe/app/layout.tsx](../../edutrack_fe/app/layout.tsx) — 89 dòng.

Dependencies: `next`, `@/components/ui/notice-provider`, `@/components/pwa/service-worker-registration`, `@/components/pwa/install-prompt`, `./globals.css`, `./pwa.css`.

Functions: `RootLayout({ children }: LayoutProps<"/">)` (dòng 75).

Exports: `metadata` (8), `viewport` (66), `RootLayout` (75).

### edutrack_fe/app/offline/page.tsx

[edutrack_fe/app/offline/page.tsx](../../edutrack_fe/app/offline/page.tsx) — 79 dòng.

Functions: `OfflinePage()` (dòng 3).

Exports: `OfflinePage` (3).

### edutrack_fe/app/page.tsx

[edutrack_fe/app/page.tsx](../../edutrack_fe/app/page.tsx) — 6 dòng.

Dependencies: `next/navigation`.

Functions: `Home()` (dòng 3).

Exports: `Home` (3).

### edutrack_fe/app/robots.ts

[edutrack_fe/app/robots.ts](../../edutrack_fe/app/robots.ts) — 25 dòng.

Dependencies: `next`.

Functions: `robots(): MetadataRoute.Robots` (dòng 3).

Exports: `robots` (3).

### edutrack_fe/app/sitemap.ts

[edutrack_fe/app/sitemap.ts](../../edutrack_fe/app/sitemap.ts) — 38 dòng.

Dependencies: `next`.

Functions: `sitemap(): MetadataRoute.Sitemap` (dòng 3).

Exports: `sitemap` (3).

### edutrack_fe/components/auth/auth-shell.tsx

[edutrack_fe/components/auth/auth-shell.tsx](../../edutrack_fe/components/auth/auth-shell.tsx) — 180 dòng.

Dependencies: `react`, `next/image`, `lucide-react`, `lucide-react`, `./auth-shell.module.css`.

Functions: `AuthShell({ eyebrow, title, description, children, steps = defaultOnboardingSteps, }: AuthShellProps)` (dòng 49).

Exports: `AuthShell` (49).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 13
type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  steps?: readonly AuthShellStep[];
};
// line 21
type AuthShellStep = {
  step: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};
```

### edutrack_fe/components/auth/forgot-password-form.tsx

[edutrack_fe/components/auth/forgot-password-form.tsx](../../edutrack_fe/components/auth/forgot-password-form.tsx) — 337 dòng.

Dependencies: `react`, `next/link`, `lucide-react`, `@/components/auth/otp-code-input`, `@/components/ui/form-field`, `@/components/ui/primary-button`, `@/lib/api/auth`, `@/lib/api/client`.

Functions: `ForgotPasswordForm()` (dòng 28).

Exports: `ForgotPasswordForm` (28).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 26
type ForgotPasswordStep = "request" | "otp" | "done";
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 56: `authApi.forgotPassword({ email, newPassword, })`
- Dòng 81: `authApi.resetPassword({ email, otp })`
- Dòng 104: `authApi.resendPasswordResetOtp({ email })`

### edutrack_fe/components/auth/login-form.tsx

[edutrack_fe/components/auth/login-form.tsx](../../edutrack_fe/components/auth/login-form.tsx) — 209 dòng.

Dependencies: `react`, `next/link`, `next/navigation`, `lucide-react`, `@/lib/api/auth`, `@/lib/api/client`, `@/lib/auth/token-storage`, `@/components/ui/form-field`, `@/components/ui/primary-button`.

Functions: `LoginForm()` (dòng 19).

Exports: `LoginForm` (19).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 56: `authApi.login({ email, password })`

### edutrack_fe/components/auth/otp-code-input.tsx

[edutrack_fe/components/auth/otp-code-input.tsx](../../edutrack_fe/components/auth/otp-code-input.tsx) — 146 dòng.

Dependencies: `react`.

Functions: `OtpCodeInput({ idPrefix, label = "Mã OTP", value, onChange, disabled = false, autoFocus = false, variant = "default", }: OtpCodeInputProps)` (dòng 19).

Exports: `OtpCodeInput` (19).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 9
type OtpCodeInputProps = {
  idPrefix: string;
  label?: string;
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  variant?: "default" | "auth";
};
```

### edutrack_fe/components/auth/register-form.tsx

[edutrack_fe/components/auth/register-form.tsx](../../edutrack_fe/components/auth/register-form.tsx) — 142 dòng.

Dependencies: `react`, `next/link`, `next/navigation`, `lucide-react`, `@/lib/api/auth`, `@/lib/api/client`, `@/lib/auth/token-storage`, `@/components/ui/form-field`, `@/components/ui/primary-button`.

Functions: `RegisterForm()` (dòng 20).

Exports: `RegisterForm` (20).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 35: `authApi.register({ fullName, email, password })`

### edutrack_fe/components/auth/verify-otp-form.tsx

[edutrack_fe/components/auth/verify-otp-form.tsx](../../edutrack_fe/components/auth/verify-otp-form.tsx) — 251 dòng.

Dependencies: `react`, `next/link`, `next/navigation`, `lucide-react`, `@/lib/api/auth`, `@/lib/api/client`, `@/lib/auth/token-storage`, `@/components/ui/form-field`, `@/components/auth/otp-code-input`, `@/components/ui/primary-button`.

Functions: `getRemainingSeconds(target?: string, now = Date.now())` (dòng 20); `formatCountdown(seconds: number)` (dòng 34); `VerifyOtpForm({ initialEmail = "" }: VerifyOtpFormProps)` (dòng 43).

Exports: `VerifyOtpForm` (43).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 14
type VerifyOtpFormProps = {
  initialEmail?: string;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 97: `authApi.verifyOtp({ email, otp })`
- Dòng 121: `authApi.resendOtp({ email })`

### edutrack_fe/components/classes/attendance/attendance-action-bar.tsx

[edutrack_fe/components/classes/attendance/attendance-action-bar.tsx](../../edutrack_fe/components/classes/attendance/attendance-action-bar.tsx) — 53 dòng.

Dependencies: `lucide-react`.

Functions: `AttendanceActionBar({ dirtyCellsSize, editingSessionsSize, isSaving, onCancel, onSaveOrClose, }: AttendanceActionBarProps)` (dòng 11).

Exports: `AttendanceActionBar` (11).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
type AttendanceActionBarProps = {
  dirtyCellsSize: number;
  editingSessionsSize: number;
  isSaving: boolean;
  onCancel: () => void;
  onSaveOrClose: () => void;
};
```

### edutrack_fe/components/classes/attendance/attendance-legend.tsx

[edutrack_fe/components/classes/attendance/attendance-legend.tsx](../../edutrack_fe/components/classes/attendance/attendance-legend.tsx) — 32 dòng.

Functions: `AttendanceLegend({ showingCount, totalCount, }: { showingCount: number; totalCount: number; })` (dòng 1).

Exports: `AttendanceLegend` (1).

### edutrack_fe/components/classes/attendance/attendance-table.tsx

[edutrack_fe/components/classes/attendance/attendance-table.tsx](../../edutrack_fe/components/classes/attendance/attendance-table.tsx) — 228 dòng.

Dependencies: `lucide-react`, `@/types/school`, `../class-attendance-tab.module.css`, `../classroom-utils`.

Functions: `AttendanceTable({ sessions, activeStudents, localRecords, savedSessions, billedCells, editingSessions, overviewStats, onToggleStatus, onUnlockSession, scrollContainerRef, }: AttendanceTableProps)` (dòng 23); `displayDateForLabel(date: string)` (dòng 225).

Exports: `AttendanceTable` (23).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 10
type AttendanceTableProps = {
  sessions: TeacherScheduleEvent[];
  activeStudents: Student[];
  localRecords: Record<string, AttendanceStatus>;
  savedSessions: Set<string>;
  billedCells: Set<string>;
  editingSessions: Set<string>;
  overviewStats: Record<string, { present: number; absent: number; excused: number }>;
  onToggleStatus: (sessionId: string, studentId: string) => void;
  onUnlockSession: (sessionId: string) => void;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
};
```

### edutrack_fe/components/classes/class-attendance-tab.tsx

[edutrack_fe/components/classes/class-attendance-tab.tsx](../../edutrack_fe/components/classes/class-attendance-tab.tsx) — 377 dòng.

Dependencies: `react`, `@/lib/api/school`, `@/components/ui/notice-provider`, `@/types/school`, `lucide-react`, `./classroom-ui`, `./attendance/attendance-table`, `./attendance/attendance-legend`, `./attendance/attendance-action-bar`.

Functions: `ClassAttendanceTab({ classroom }: ClassAttendanceTabProps)` (dòng 23); `getApiErrorMessage(error: unknown, fallback: string)` (dòng 349).

Exports: `ClassAttendanceTab` (23).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 19
type ClassAttendanceTabProps = {
  classroom: ClassroomDetail;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 47: `schoolApi.getAttendanceSheet(classroom.id)`
- Dòng 231: `schoolApi.takeAttendanceBatch(classroom.id, { sessions: payloadSessions })`

### edutrack_fe/components/classes/class-schedule-parts.tsx

[edutrack_fe/components/classes/class-schedule-parts.tsx](../../edutrack_fe/components/classes/class-schedule-parts.tsx) — 1508 dòng.

Dependencies: `lucide-react`, `react`, `react`, `react-dom`, `@/types/school`, `./classroom-ui`, `./classroom-utils`, `./classroom-manager.module.css`, `./class-schedule-tab.module.css`.

Functions: `SummaryItem({ icon, label, value, }: { icon: ReactNode; label: string; value: string; })` (dòng 227); `CurrentFixedSchedule({ schedule, isSuspended, onSuspend, onResume, }: { schedule: LatestFixedSchedule \| null; isSuspended?: boolean; onSuspend?: () => void; onResume?: () => void; })` (dòng 247); `WeekCalendar({ days, eventsByDateAndPeriod, onEventSelect, periods, }: { days: TeacherScheduleDay[]; eventsByDateAndPeriod: Map<string, TeacherScheduleEvent[]>; onEventSelect: (event: TeacherScheduleEvent) => void; periods: SchedulePeriod[]; })` (dòng 309); `DayHeader({ day }: { day: TeacherScheduleDay })` (dòng 379); `PeriodHeader({ period }: { period: SchedulePeriod })` (dòng 388); `CalendarCell({ day, events, onEventSelect, period, }: { day: TeacherScheduleDay; events: TeacherScheduleEvent[]; onEventSelect: (event: TeacherScheduleEvent) => void; period: SchedulePeriod; })` (dòng 402); `ScheduleEventCard({ event, onSelect, }: { event: TeacherScheduleEvent; onSelect: () => void; })` (dòng 440); `TemporarySchedulePanel({ isRevoking, onEdit, onRevoke, schedules, }: { isRevoking: boolean; onEdit: (schedule: ClassTemporarySchedule) => void; onRevoke: (scheduleId: string) => void; schedules: ClassTemporarySchedule[]; })` (dòng 490); `LessonAdjustmentControls({ event, form, isSaving, mode, onCancel, onChange, onModeChange, onSave, }: { event: TeacherScheduleEvent; form: TemporaryScheduleForm; isSaving: boolean; mode: ScheduleOverrideAction \| ""; onCancel: () => void; onChange: Dispatch<SetStateAction<TemporaryScheduleForm>>; onModeChange: (mode: ScheduleOverrideAction) => void; onSave: () => void; })` (dòng 559); `CalendarSkeleton({ days, periods, }: { days: TeacherScheduleDay[]; periods: SchedulePeriod[]; })` (dòng 698); `SelectField({ label, onChange, options, value, }: { label: string; onChange: (value: string) => void; options: SelectOption[]; value: string; })` (dòng 752); `DateField({ label, onChange, value, }: { label: string; onChange: (value: string) => void; value: string; })` (dòng 904); `TimeField({ label, onChange, value, }: { label: string; onChange: (value: string) => void; value: string; })` (dòng 929); `buildFixedFormFromSchedule(schedule: LatestFixedSchedule \| null): FixedScheduleForm` (dòng 959); `buildTemporaryFormFromSchedule(schedule: ClassTemporarySchedule): TemporaryScheduleForm` (dòng 974); `buildTemporaryFormFromEvent(event: TeacherScheduleEvent, action: ScheduleOverrideAction): TemporaryScheduleForm` (dòng 991); `validateFixedSchedule(form: FixedScheduleForm)` (dòng 1026); `buildTemporaryPayload(form: TemporaryScheduleForm): CreateTemporarySchedulePayload \| string` (dòng 1052); `formatTemporarySchedule(schedule: ClassTemporarySchedule)` (dòng 1111); `getActionLabel(action: ScheduleOverrideAction)` (dòng 1125); `getTemporaryIcon(action: ScheduleOverrideAction)` (dòng 1141); `getEventStyle(event: TeacherScheduleEvent)` (dòng 1157); `getEventIcon(type: TeacherScheduleEventType)` (dòng 1171); `getEventLabel(type: TeacherScheduleEventType)` (dòng 1191); `formatTimeRange(event: TeacherScheduleEvent)` (dòng 1215); `getLessonContent(event: TeacherScheduleEvent)` (dòng 1223); `getCalendarCellKey(date: string, period: SessionPeriodValue)` (dòng 1229); `compareEventsByStartTime(firstEvent: TeacherScheduleEvent, secondEvent: TeacherScheduleEvent)` (dòng 1233); `getTimeOrderValue(time?: string)` (dòng 1243); `getSessionPeriod(time?: string): { label: string; value: SessionPeriodValue; }` (dòng 1253); `getSessionPeriodIcon(period: SessionPeriodValue)` (dòng 1286); `mapEventTypeToScheduleType(type: TeacherScheduleEventType)` (dòng 1302); `isStandaloneTemporaryAction(action: ScheduleOverrideAction)` (dòng 1322); `getTemporaryScheduleIdFromEvent(event: TeacherScheduleEvent)` (dòng 1326); `isTemporaryScheduleInWeek(schedule: ClassTemporarySchedule, weekStartKey: string)` (dòng 1334); `buildWeekDays(weekStartKey: string): TeacherScheduleDay[]` (dòng 1347); `formatDate(value?: string)` (dòng 1358); `toDateInputValue(value?: string)` (dòng 1372); `normalizeTimeInput(value: string)` (dòng 1391); `normalizeTimeOnBlur(value: string)` (dòng 1401); `getCurrentWeekStartKey(): string` (dòng 1415); `getWeekStartKey(dateKey: string): string` (dòng 1428); `addDaysToDateKey(dateKey: string, days: number): string` (dòng 1440); `isToday(dateKey: string)` (dòng 1450); `parseVietnamDateKey(value: string)` (dòng 1454); `getVietnamDayOfWeek(date: Date)` (dòng 1477); `toVietnamDateKey(date: Date)` (dòng 1484); `addDays(date: Date, days: number)` (dòng 1493); `getDayLabel(dayOfWeek: number)` (dòng 1497).

Exports: `FixedScheduleForm` (43), `TemporaryScheduleForm` (48), `LessonContentForm` (61), `ScheduleConfirmAction` (66), `SelectOption` (73), `SessionPeriodValue` (79), `SchedulePeriod` (82), `emptySlot` (88), `initialFixedForm` (94), `initialTemporaryForm` (99), `initialLessonForm` (110), `dayOptions` (115), `actionOptions` (125), `calendarPeriods` (136), `unknownPeriod` (154), `SummaryItem` (227), `CurrentFixedSchedule` (247), `WeekCalendar` (309), `TemporarySchedulePanel` (490), `LessonAdjustmentControls` (559), `CalendarSkeleton` (698), `SelectField` (752), `DateField` (904), `TimeField` (929), `buildFixedFormFromSchedule` (959), `buildTemporaryFormFromSchedule` (974), `buildTemporaryFormFromEvent` (991), `validateFixedSchedule` (1026), `buildTemporaryPayload` (1052), `getActionLabel` (1125), `getEventStyle` (1157), `getEventIcon` (1171), `formatTimeRange` (1215), `getCalendarCellKey` (1229), `compareEventsByStartTime` (1233), `getSessionPeriod` (1253), `mapEventTypeToScheduleType` (1302), `isStandaloneTemporaryAction` (1322), `getTemporaryScheduleIdFromEvent` (1326), `isTemporaryScheduleInWeek` (1334), `buildWeekDays` (1347), `formatDate` (1358), `getCurrentWeekStartKey` (1415), `getWeekStartKey` (1428), `addDaysToDateKey` (1440).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 43
export type FixedScheduleForm = {
  effectiveFrom: string;
  schedules: ClassScheduleSlot[];
};
// line 48
export type TemporaryScheduleForm = {
  action: ScheduleOverrideAction;
  originalDate: string;
  originalStartTime?: string;
  originalEndTime?: string;
  newDate: string;
  startTime: string;
  endTime: string;
  reason: string;
  topic: string;
  content: string;
};
// line 61
export type LessonContentForm = {
  topic: string;
  content: string;
};
// line 66
export type ScheduleConfirmAction =
  | { type: "fixed" }
  | { type: "temporary" }
  | { scheduleId: string; type: "revoke" }
  | { type: "lessonContent" }
  | { type: "lessonAdjustment" };
// line 73
export type SelectOption = {
  icon?: ReactNode;
  label: string;
  value: string;
};
// line 79
export type SessionPeriodValue =
  "morning" | "afternoon" | "evening" | "unknown";
// line 82
export type SchedulePeriod = {
  label: string;
  timeHint: string;
  value: SessionPeriodValue;
};
```

### edutrack_fe/components/classes/class-schedule-tab.tsx

[edutrack_fe/components/classes/class-schedule-tab.tsx](../../edutrack_fe/components/classes/class-schedule-tab.tsx) — 1616 dòng.

Dependencies: `lucide-react`, `react`, `react`, `./schedule-history-modal`, `@/lib/api/school`, `@/types/school`, `./classroom-ui`, `./classroom-utils`, `./classroom-manager.module.css`, `./class-schedule-tab.module.css`, `../schedule/schedule-availability-picker`, `../schedule/schedule-source-picker`, `../schedule/schedule-conflict-feedback`, `@/components/ui/notice-provider`, `./class-schedule-parts`.

Functions: `ClassScheduleTab({ classroom, onScheduleChanged, }: { classroom: ClassroomDetail; onScheduleChanged?: () => Promise<void> \| void; })` (dòng 101).

Exports: `ClassScheduleTab` (101).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 156: `schoolApi.getClassSchedules(classroom.id)`
- Dòng 157: `schoolApi.getTeacherWeekSchedule(selectedWeekStart)`
- Dòng 339: `schoolApi.checkFixedSchedule(classroom.id, fixedForm)`
- Dòng 359: `schoolApi.resumeFixedSchedule(classroom.id, { resumeFrom: fixedForm.effectiveFrom, schedules: fixedForm.schedules, })`
- Dòng 363: `schoolApi.saveFixedSchedule(classroom.id, fixedForm)`
- Dòng 401: `schoolApi.checkTemporarySchedule(classroom.id, payload, editingTemporarySchedule?.id)`
- Dòng 425: `schoolApi.updateTemporarySchedule(classroom.id, editingTemporarySchedule.id, payload)`
- Dòng 432: `schoolApi.createTemporarySchedule(classroom.id, payload)`
- Dòng 460: `schoolApi.revokeTemporarySchedule(classroom.id, scheduleId)`
- Dòng 509: `schoolApi.saveClassSessionContent(classroom.id, { content: lessonForm.content.trim() \|\| undefined, date: selectedEvent.date, endTime: selectedEvent.endTime, scheduleType: mapEventTypeToScheduleType(selectedEvent.type), startTime)`
- Dòng 545: `schoolApi.checkTemporarySchedule(classroom.id, payload, editingTemporarySchedule?.id)`
- Dòng 574: `schoolApi.updateTemporarySchedule(classroom.id, editingTemporarySchedule.id, payload)`
- Dòng 581: `schoolApi.createTemporarySchedule(classroom.id, payload)`
- Dòng 625: `schoolApi.previewSuspendFixedSchedule(classroom.id, { suspendFrom })`
- Dòng 640: `schoolApi.suspendFixedSchedule(classroom.id, { suspendFrom, })`
- Dòng 669: `schoolApi.checkFixedSchedule(classroom.id, { effectiveFrom: resumeFrom, schedules: overview.latestFixedSchedule!.schedules })`
- Dòng 682: `schoolApi.resumeFixedSchedule(classroom.id, { resumeFrom, })`

### edutrack_fe/components/classes/class-tuition-tab.tsx

[edutrack_fe/components/classes/class-tuition-tab.tsx](../../edutrack_fe/components/classes/class-tuition-tab.tsx) — 1140 dòng.

Dependencies: `lucide-react`, `react`, `@/lib/api/school`, `@/lib/files/open-pdf-in-new-tab`, `@/types/invoice-template`, `./tuition/receipt-history`, `./tuition/billing-student-list`, `./tuition/tuition-metric`, `./tuition/price-history-modal`, `./tuition/receipt-dialogs`, `@/types/school`, `./classroom-utils`, `./classroom-ui`, `@/components/ui/notice-provider`.

Functions: `downloadBlobFile(blob: Blob, fileName: string, fallbackMimeType: string, extension: string)` (dòng 66); `ClassTuitionTab({ classroom, initialIssueMode = "class", initialIssueStudent, onClassUpdated, onInitialIssueHandled, }: { classroom: ClassroomDetail; initialIssueMode?: IssueMode; initialIssueStudent?: Student \| null; onClassUpdated?: (classroom: Classroom) => void; onInitialIssueHandled?: () => void; })` (dòng 93); `ReceiptPreviewDialog({ html, onClose, }: { html: string; onClose: () => void; })` (dòng 986); `PriceSettingsPanel({ form, isLoading, makeupPrice, onChange, onPriceHistory, onSubmit, priceEffectiveFrom, regularPrice, }: { form: PriceFormState; isLoading: boolean; makeupPrice: number; onChange: (form: PriceFormState) => void; onPriceHistory: () => void; onSubmit: () => void; priceEffectiveFrom?: string \| null; regularPrice: number; })` (dòng 1017); `PriceDateField({ onChange, value, }: { onChange: (value: string) => void; value: string; })` (dòng 1112).

Exports: `ClassTuitionTab` (93).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 157: `schoolApi.getBillingOverview(classroom.id)`
- Dòng 158: `schoolApi.listReceipts({ classId: classroom.id, })`
- Dòng 286: `schoolApi.getStudentBillingOverview(student.id, candidateFilters)`
- Dòng 301: `schoolApi.getStudentBillingCandidates(student.id, { ...candidateFilters, classIds: effectiveClassIds, })`
- Dòng 311: `schoolApi.getBillingCandidates(classroom.id, student.id, candidateFilters)`
- Dòng 379: `schoolApi.previewStudentReceipt(selectedStudent.id, payload)`
- Dòng 380: `schoolApi.previewReceipt(classroom.id, selectedStudent.id, payload)`
- Dòng 413: `schoolApi.issueStudentReceipt(selectedStudent.id, payload)`
- Dòng 414: `schoolApi.issueReceipt(classroom.id, selectedStudent.id, payload)`
- Dòng 487: `schoolApi.getReceiptDownload(receipt.id)`
- Dòng 506: `schoolApi.getReceiptDownload(receipt.id, signal)`
- Dòng 527: `schoolApi.downloadReceipts({ receiptIds: selectedReceipts.map((receipt) => receipt.id), })`
- Dòng 552: `schoolApi.retryReceiptPdf(receipt.id)`
- Dòng 572: `schoolApi.cancelReceipt(receiptToCancel.id)`
- Dòng 636: `schoolApi.uploadReceiptPaymentProof(paymentReceipt.id, paymentForm.proofFile)`
- Dòng 642: `schoolApi.updateReceiptPayment(paymentReceipt.id, { paymentStatus: paymentForm.paymentStatus, paidAmount: paymentForm.paymentStatus === "partially_paid" ? parsedPaidAmount : undefined, paidAt: paymentForm.paymentStatus === "unpaid)`
- Dòng 747: `schoolApi.updateClass(classroom.id, { regularPrice, makeupPrice, priceEffectiveFrom: priceForm.priceEffectiveFrom, })`

### edutrack_fe/components/classes/classroom-detail-page.tsx

[edutrack_fe/components/classes/classroom-detail-page.tsx](../../edutrack_fe/components/classes/classroom-detail-page.tsx) — 546 dòng.

Dependencies: `next/link`, `next/dynamic`, `lucide-react`, `next/navigation`, `react`, `react`, `@/lib/api/school`, `@/types/school`, `./classroom-detail-tabs`, `./classroom-types`, `@/components/ui/notice-provider`, `./classroom-ui`, `./classroom-utils`, `./create-class-modal`, `./use-deferred-class-image-upload`.

Functions: `ClassroomDetailPage({ classId }: { classId: string })` (dòng 46); `buildClassFormFromClass(classroom: ClassroomDetail): ClassFormState` (dòng 517); `buildClassColorUsages(classrooms: Classroom[], ignoredClassId?: string): ClassColorUsage[]` (dòng 533).

Exports: `ClassroomDetailPage` (46).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 81: `schoolApi.getClassDetail(classId)`
- Dòng 110: `schoolApi.listClasses()`
- Dòng 136: `schoolApi.removeStudentFromClass(classId, student.id)`
- Dòng 156: `schoolApi.hardDeleteStudentFromClass(classId, student.id)`
- Dòng 180: `schoolApi.removeStudentsFromClass(classId, students.map((student) => student.id))`
- Dòng 288: `schoolApi.updateClass(classDetail.id, { name: classForm.name.trim(), description: classForm.description.trim(), imageUrl: uploadedImageUrl ?? (typedImageUrl \|\| undefined), colorIndex: classForm.colorIndex, colorHex: cl)`
- Dòng 339: `schoolApi.deleteClass(classDetail.id)`

### edutrack_fe/components/classes/classroom-detail-tabs.tsx

[edutrack_fe/components/classes/classroom-detail-tabs.tsx](../../edutrack_fe/components/classes/classroom-detail-tabs.tsx) — 791 dòng.

Dependencies: `next/dynamic`, `lucide-react`, `react`, `react`, `@/types/school`, `./classroom-utils`, `./classroom-ui`, `./classroom-manager.module.css`.

Functions: `ClassroomDetailTabs({ classroom, isLoading, initialActiveTab, initialIssueMode, initialIssueStudent, onAddStudent, onArchiveClass, onClassUpdated, onEditClass, onInitialIssueHandled, onRemoveStudent, onRemoveStudents, onDeleteStudent, onScheduleChanged, removingStudentId, removingStudentIds = [], deletingStudentId, }: { classroom: ClassroomDetail \| null; isLoading: boolean; initialActiveTab?: DetailTab; initialIssueMode?: "class" \| "multi_class"; initialIssueStudent?: Student \| null; onAddStudent: () => void; onArchiveClass?: () => void; onClassUpdated?: (classroom: Classroom) => void; onEditClass?: () => void; onInitialIssueHandled?: () => void; onRemoveStudent: (student: Student) => void; onRemoveStudents: (students: Student[]) => void; onDeleteStudent: (student: Student) => void; onScheduleChanged?: () => Promise<void> \| void; removingStudentId: string; removingStudentIds?: string[]; deletingStudentId: string; })` (dòng 80); `StudentActionMenu({ student, isRemoving, isDeleting, disabled, onRemove, onDelete, }: { student: Student; isRemoving: boolean; isDeleting: boolean; disabled: boolean; onRemove: () => void; onDelete: () => void; })` (dòng 342); `StudentsTab({ filteredStudents, onAddStudent, onRemoveStudent, onRemoveStudents, onDeleteStudent, onSelectStudent, removingStudentId, removingStudentIds, deletingStudentId, searchValue, setSearchValue, totalStudents, }: { filteredStudents: Student[]; onAddStudent: () => void; onRemoveStudent: (student: Student) => void; onRemoveStudents: (students: Student[]) => void; onDeleteStudent: (student: Student) => void; onSelectStudent: (student: Student) => void; removingStudentId: string; removingStudentIds: string[]; deletingStudentId: string; searchValue: string; setSearchValue: (value: string) => void; totalStudents: number; })` (dòng 496); `StudentIdentity({ student }: { student: Student })` (dòng 737); `FutureTab({ tab }: { tab: DetailTab })` (dòng 753).

Exports: `ClassroomDetailTabs` (80).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 66
type DetailTab = "students" | "schedule" | "tuition" | "scores" | "attendance";
```

### edutrack_fe/components/classes/classroom-types.ts

[edutrack_fe/components/classes/classroom-types.ts](../../edutrack_fe/components/classes/classroom-types.ts) — 125 dòng.

Dependencies: `@/types/school`.

Functions: `buildStudentPayload(form: StudentFormState): CreateStudentPayload` (dòng 73); `buildStudentFormFromStudent(student: Student): StudentFormState` (dòng 99); `toDateInputValue(value?: string)` (dòng 118).

Exports: `Notice` (9), `ClassFormState` (15), `StudentFormState` (27), `initialClassForm` (44), `initialStudentForm` (56), `buildStudentPayload` (73), `buildStudentFormFromStudent` (99).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 9
export type Notice = {
  type: "success" | "error" | "info" | "warning";
  title?: string;
  text: string;
};
// line 15
export type ClassFormState = {
  name: string;
  description: string;
  imageUrl: string;
  colorIndex: number;
  colorHex: string;
  regularPrice: string;
  makeupPrice: string;
  priceEffectiveFrom: string;
  status: ClassStatus;
};
// line 27
export type StudentFormState = {
  studentCode: string;
  fullName: string;
  gender: Gender;
  avatarUrl: string;
  dateOfBirth: string;
  gradeLevel: string;
  phone: string;
  parentFullName: string;
  parentPhone: string;
  parentRelation: string;
  parentNote: string;
  address: string;
  note: string;
  status: StudentStatus;
};
```

### edutrack_fe/components/classes/classroom-ui.tsx

[edutrack_fe/components/classes/classroom-ui.tsx](../../edutrack_fe/components/classes/classroom-ui.tsx) — 400 dòng.

Dependencies: `lucide-react`, `react`, `react`, `./classroom-types`, `./classroom-manager.module.css`.

Functions: `Modal({ children, onClose, size = "default", title, }: { children: ReactNode; onClose: () => void; size?: "default" \| "sm" \| "wide"; title: string; })` (dòng 23); `ConfirmDialog({ cancelText = "Hủy", confirmText = "Đồng ý", description, icon, isLoading = false, onCancel, onConfirm, title, tone = "default", }: { cancelText?: string; confirmText?: string; description: string; icon?: ReactNode; isLoading?: boolean; onCancel: () => void; onConfirm: () => void; title: string; tone?: "default" \| "danger"; })` (dòng 60); `NoticeBanner({ durationMs = 3500, notice, onClose, }: { durationMs?: number; notice: Notice; onClose?: () => void; })` (dòng 134); `getNoticeToastConfig(type: Notice["type"])` (dòng 195); `InlineLoading({ text }: { text: string })` (dòng 239); `EmptyState({ action, icon, text, title, }: { action?: ReactNode; icon: ReactNode; text: string; title?: string; })` (dòng 251); `TextInput({ icon, label, ...props }: InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode; label: string; })` (dòng 282); `TextArea({ icon, label, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { icon?: ReactNode; label: string; })` (dòng 312); `PrimaryAction({ children, className = "", icon, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { icon?: ReactNode; })` (dòng 342); `SecondaryAction({ children, className = "", icon, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { icon?: ReactNode; })` (dòng 361); `StudentAvatar({ alt, size = "md", src, }: { alt: string; size?: "sm" \| "md" \| "lg"; src: string; })` (dòng 380).

Exports: `Modal` (23), `ConfirmDialog` (60), `NoticeBanner` (134), `InlineLoading` (239), `EmptyState` (251), `TextInput` (282), `TextArea` (312), `PrimaryAction` (342), `SecondaryAction` (361), `StudentAvatar` (380).

### edutrack_fe/components/classes/classroom-utils.ts

[edutrack_fe/components/classes/classroom-utils.ts](../../edutrack_fe/components/classes/classroom-utils.ts) — 541 dòng.

Dependencies: `@/types/school`, `@/lib/api/errors`.

Functions: `formatMoney(value: number)` (dòng 59); `formatCurrencyInput(value: string)` (dòng 67); `parseCurrencyInput(value: string)` (dòng 77); `getVietnamTodayInputDate()` (dòng 89); `toVietnamDateInputValue(value?: string \| Date \| null)` (dòng 98); `getCurrencyDigits(value: string)` (dòng 117); `formatCurrencyDigits(digits: string)` (dòng 121); `getErrorMessage(error: unknown)` (dòng 125); `normalizeClassColorHex(value?: string \| null)` (dòng 129); `getClassColorHex({ colorHex, colorIndex, }: { colorHex?: string \| null; colorIndex?: number \| null; })` (dòng 139); `getClassColorLabel(colorHex?: string \| null)` (dòng 151); `getSuggestedClassColors(usedColorHexes: Array<string \| null \| undefined>, count = 3, variation = 0)` (dòng 168); `buildAdaptiveClassColorCandidates(variation: number)` (dòng 232); `getClassColorIndexForHue(hue: number)` (dòng 267); `getGeneratedColorLabel(colorHex: string)` (dòng 299); `getClassColorTheme(colorHex?: string \| null)` (dòng 343); `mixHexColor(color: string, target: string, targetWeight: number)` (dòng 354); `hexToRgb(color: string)` (dòng 366); `getPerceptualColorDistance(firstColor: string, secondColor: string)` (dòng 376); `rgbToOklab({ r, g, b }: { r: number; g: number; b: number })` (dòng 387); `rgbToHsl({ r, g, b }: { r: number; g: number; b: number })` (dòng 422); `hslToHex({ hue, lightness, saturation, }: { hue: number; lightness: number; saturation: number; })` (dòng 450); `normalizeHue(hue: number)` (dòng 492); `getCircularHueDistance(firstHue: number, secondHue: number)` (dòng 496); `rgbToHex({ r, g, b }: { r: number; g: number; b: number })` (dòng 502); `getGenderLabel(gender?: Gender)` (dòng 508); `getStudentAvatar(student: Student)` (dòng 520); `getDefaultAvatarByGender(gender: Gender)` (dòng 529); `normalizeVisibleText(value?: string)` (dòng 533).

Exports: `DEFAULT_BOY_AVATAR_URL` (4), `DEFAULT_GIRL_AVATAR_URL` (6), `DEFAULT_CLASS_IMAGE_URL` (8), `CLASS_COLOR_OPTIONS` (11), `ClassColorSuggestion` (22), `CLASS_COLOR_SUGGESTION_OPTIONS` (33), `DEFAULT_CLASS_COLOR_HEX` (49), `formatMoney` (59), `formatCurrencyInput` (67), `parseCurrencyInput` (77), `getVietnamTodayInputDate` (89), `toVietnamDateInputValue` (98), `getErrorMessage` (125), `normalizeClassColorHex` (129), `getClassColorHex` (139), `getClassColorLabel` (151), `getSuggestedClassColors` (168), `getClassColorTheme` (343), `getGenderLabel` (508), `getStudentAvatar` (520), `getDefaultAvatarByGender` (529), `normalizeVisibleText` (533).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 22
export type ClassColorSuggestion = {
  accent: string;
  colorIndex: number;
  label: string;
};
```

### edutrack_fe/components/classes/classrooms-page.tsx

[edutrack_fe/components/classes/classrooms-page.tsx](../../edutrack_fe/components/classes/classrooms-page.tsx) — 512 dòng.

Dependencies: `next/link`, `lucide-react`, `next/navigation`, `react`, `react`, `@/lib/api/school`, `@/types/school`, `./classroom-types`, `@/components/ui/notice-provider`, `./classroom-ui`, `./classroom-utils`, `./classroom-manager.module.css`, `./create-class-modal`, `./use-deferred-class-image-upload`.

Functions: `ClassroomsPage()` (dòng 52); `buildClassColorUsages(classrooms: Classroom[], ignoredClassId?: string): ClassColorUsage[]` (dòng 277); `ClassroomToolbar({ onCreateClass, onSearchChange, searchValue, }: { onCreateClass: () => void; onSearchChange: (value: string) => void; searchValue: string; })` (dòng 291); `ClassroomGrid({ classes, isLoading, searchTerm, }: { classes: Classroom[]; isLoading: boolean; searchTerm: string; })` (dòng 324); `ClassroomGridItem({ classroom }: { classroom: Classroom })` (dòng 360); `ClassroomGridSkeleton()` (dòng 437); `getStatusLabel(status: ClassStatus)` (dòng 458); `getStatusClassName(status: ClassStatus)` (dòng 470); `getLatestScheduleText(schedule: LatestFixedSchedule \| null)` (dòng 482); `formatScheduleSlot(slot: ClassScheduleSlot)` (dòng 497); `getDayLabel(dayOfWeek: number)` (dòng 501).

Exports: `ClassroomsPage` (52).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 79: `schoolApi.listClasses(classSearch)`
- Dòng 106: `schoolApi.listClasses()`
- Dòng 179: `schoolApi.createClass({ name: classForm.name, description: classForm.description \|\| undefined, imageUrl: uploadedImageUrl ?? (typedImageUrl \|\| undefined), colorIndex: classForm.colorIndex, colorHex: cla)`

### edutrack_fe/components/classes/create-class-modal.tsx

[edutrack_fe/components/classes/create-class-modal.tsx](../../edutrack_fe/components/classes/create-class-modal.tsx) — 639 dòng.

Dependencies: `lucide-react`, `react`, `react`, `@/types/school`, `./classroom-types`, `./classroom-ui`, `./classroom-utils`.

Functions: `CurrencyInput({ label, onChange, placeholder, value, }: { label: string; onChange: (value: string) => void; placeholder: string; value: string; })` (dòng 45); `CreateClassModal({ form, imageFileName, imagePreviewUrl, isSubmitting, isUploadingImage, onChange, onClose, onImageFileChange, onImageUrlChange, onSubmit, usedColorUsages, }: { form: ClassFormState; imageFileName: string; imagePreviewUrl?: string; isSubmitting: boolean; isUploadingImage: boolean; onChange: (form: ClassFormState) => void; onClose: () => void; onImageFileChange: (event: ChangeEvent<HTMLInputElement>) => void; onImageUrlChange: (imageUrl: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; usedColorUsages: ClassColorUsage[]; })` (dòng 83); `EditClassModal({ form, imageFileName, imagePreviewUrl, isSubmitting, isUploadingImage, onChange, onClose, onImageFileChange, onImageUrlChange, onSubmit, usedColorUsages, }: { form: ClassFormState; imageFileName: string; imagePreviewUrl?: string; isSubmitting: boolean; isUploadingImage: boolean; onChange: (form: ClassFormState) => void; onClose: () => void; onImageFileChange: (event: ChangeEvent<HTMLInputElement>) => void; onImageUrlChange: (imageUrl: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; usedColorUsages: ClassColorUsage[]; })` (dòng 129); `ClassFormModal({ form, imageFileName, imagePreviewUrl, isEditMode = false, isSubmitting, isUploadingImage, onChange, onClose, onImageFileChange, onImageUrlChange, onSubmit, submitIcon, submitLoadingIcon, submitText, title, usedColorUsages, }: { form: ClassFormState; imageFileName: string; imagePreviewUrl?: string; isEditMode?: boolean; isSubmitting: boolean; isUploadingImage: boolean; onChange: (form: ClassFormState) => void; onClose: () => void; onImageFileChange: (event: ChangeEvent<HTMLInputElement>) => void; onImageUrlChange: (imageUrl: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; submitIcon: ReactNode; submitLoadingIcon: ReactNode; submitText: string; title: string; usedColorUsages: ClassColorUsage[]; })` (dòng 176); `ClassImagePicker({ fileName, form, imagePreviewUrl, isUploading, onFileChange, onImageUrlChange, }: { fileName: string; form: ClassFormState; imagePreviewUrl?: string; isUploading: boolean; onFileChange: (event: ChangeEvent<HTMLInputElement>) => void; onImageUrlChange: (imageUrl: string) => void; })` (dòng 324); `ClassColorPicker({ onChange, usedColorUsages, value, }: { onChange: (colorHex: string, colorIndex?: number) => void; usedColorUsages: ClassColorUsage[]; value: string; })` (dòng 411); `ClassStatusPicker({ onChange, value, }: { onChange: (status: ClassStatus) => void; value: ClassStatus; })` (dòng 599).

Exports: `ClassColorUsage` (38), `CreateClassModal` (83), `EditClassModal` (129).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 38
export type ClassColorUsage = {
  classId: string;
  className: string;
  colorIndex: number;
  colorHex: string;
};
```

### edutrack_fe/components/classes/exam/class-exam-tab.tsx

[edutrack_fe/components/classes/exam/class-exam-tab.tsx](../../edutrack_fe/components/classes/exam/class-exam-tab.tsx) — 534 dòng.

Dependencies: `react`, `@/lib/api/school`, `@/types/school`, `lucide-react`, `../classroom-ui`, `@/components/ui/notice-provider`, `./exam-desktop-table`, `./exam-mobile-list`, `./exam-create-modal`, `./exam-evidence-modal`.

Functions: `ClassExamTab({ classroom }: ClassExamTabProps)` (dòng 32); `getApiErrorMessage(error: unknown, fallback: string)` (dòng 500); `sortExamsByDate(first: Exam, second: Exam)` (dòng 529).

Exports: `ClassExamTab` (32).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 22
type ClassExamTabProps = {
  classroom: ClassroomDetail;
};
// line 26
type PendingEvidenceFile = {
  id: string;
  file: File;
  previewUrl: string;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 84: `schoolApi.getExamSheet(classroom.id)`
- Dòng 204: `schoolApi.uploadExamEvidenceImage(classroom.id, pendingFile.file)`
- Dòng 218: `schoolApi.takeExamScoresBatch(classroom.id, { scores: scoresPayload })`
- Dòng 251: `schoolApi.uploadExamFile(classroom.id, file)`
- Dòng 263: `schoolApi.updateExam(classroom.id, examToEdit.id, finalPayload as UpdateExamPayload)`
- Dòng 275: `schoolApi.createExam(classroom.id, finalPayload)`
- Dòng 292: `schoolApi.deleteExam(classroom.id, deleteExamConfirmId)`

### edutrack_fe/components/classes/exam/exam-create-modal.tsx

[edutrack_fe/components/classes/exam/exam-create-modal.tsx](../../edutrack_fe/components/classes/exam/exam-create-modal.tsx) — 199 dòng.

Dependencies: `react`, `react`, `date-fns`, `lucide-react`, `@/types/school`, `../classroom-ui`.

Functions: `ExamCreateModal({ examToEdit, onClose, onDelete, onSubmit, isSubmitting, }: ExamCreateModalProps)` (dòng 23).

Exports: `ExamCreateModal` (23).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 15
type ExamCreateModalProps = {
  examToEdit?: Exam;
  onClose: () => void;
  onDelete?: () => void;
  onSubmit: (payload: CreateExamPayload, file?: File | null) => Promise<void>;
  isSubmitting: boolean;
};
```

### edutrack_fe/components/classes/exam/exam-desktop-table.tsx

[edutrack_fe/components/classes/exam/exam-desktop-table.tsx](../../edutrack_fe/components/classes/exam/exam-desktop-table.tsx) — 147 dòng.

Dependencies: `@/types/school`, `./exam-sheet.module.css`, `../classroom-ui`, `../classroom-utils`, `date-fns`, `lucide-react`.

Functions: `ExamDesktopTable({ students, exams, localScores, localNotes, dirtyCells, onEditExam, onUploadEvidence, }: ExamDesktopTableProps)` (dòng 24).

Exports: `ExamDesktopTable` (24).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 14
type ExamDesktopTableProps = {
  students: Student[];
  exams: Exam[];
  localScores: Record<string, number>;
  localNotes: Record<string, string>;
  dirtyCells: Set<string>;
  onEditExam: (exam: Exam) => void;
  onUploadEvidence: (examId: string, studentId: string) => void;
};
```

### edutrack_fe/components/classes/exam/exam-evidence-modal.tsx

[edutrack_fe/components/classes/exam/exam-evidence-modal.tsx](../../edutrack_fe/components/classes/exam/exam-evidence-modal.tsx) — 168 dòng.

Dependencies: `react`, `react`, `lucide-react`.

Functions: `ExamEvidenceModal({ studentName, examTitle, existingImages, onClose, onUpload, isUploading, score, note, maxScore, onScoreChange, onNoteChange, onRemove, }: ExamEvidenceModalProps)` (dòng 24).

Exports: `ExamEvidenceModal` (24).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 7
type ExamEvidenceModalProps = {
  examId: string;
  studentId: string;
  studentName: string;
  examTitle: string;
  existingImages: string[];
  onClose: () => void;
  onUpload: (file: File) => Promise<void>;
  isUploading: boolean;
  score: string;
  note: string;
  maxScore: number;
  onScoreChange: (value: string) => void;
  onNoteChange: (value: string) => void;
  onRemove: (imageUrl: string) => void;
};
```

### edutrack_fe/components/classes/exam/exam-mobile-list.tsx

[edutrack_fe/components/classes/exam/exam-mobile-list.tsx](../../edutrack_fe/components/classes/exam/exam-mobile-list.tsx) — 186 dòng.

Dependencies: `react`, `@/types/school`, `date-fns`, `lucide-react`, `../classroom-ui`, `../classroom-utils`.

Functions: `ExamMobileList({ students, exams, localScores, localNotes, dirtyCells, onScoreChange, onNoteChange, onEditExam, onUploadEvidence, }: ExamMobileListProps)` (dòng 22).

Exports: `ExamMobileList` (22).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 10
type ExamMobileListProps = {
  students: Student[];
  exams: Exam[];
  localScores: Record<string, number>;
  localNotes: Record<string, string>;
  dirtyCells: Set<string>;
  onScoreChange: (examId: string, studentId: string, value: string) => void;
  onNoteChange: (examId: string, studentId: string, value: string) => void;
  onEditExam: (exam: Exam) => void;
  onUploadEvidence: (examId: string, studentId: string) => void;
};
```

### edutrack_fe/components/classes/receipt-template-picker.tsx

[edutrack_fe/components/classes/receipt-template-picker.tsx](../../edutrack_fe/components/classes/receipt-template-picker.tsx) — 122 dòng.

Dependencies: `react`, `lucide-react`, `@/lib/api/invoice-template`, `@/components/ui/select-picker`, `@/types/invoice-template`, `./classroom-ui`.

Functions: `ReceiptTemplatePicker({ value, onChange, disabled, }: { value: InvoiceTemplate \| null; onChange: (template: InvoiceTemplate \| null) => void; disabled: boolean; })` (dòng 10).

Exports: `ReceiptTemplatePicker` (10).

### edutrack_fe/components/classes/schedule-history-modal.tsx

[edutrack_fe/components/classes/schedule-history-modal.tsx](../../edutrack_fe/components/classes/schedule-history-modal.tsx) — 251 dòng.

Dependencies: `lucide-react`, `react`, `@/lib/api/school`, `@/types/school`, `./class-schedule-parts`, `./classroom-utils`, `./classroom-ui`.

Functions: `versionStatus(version: LatestFixedSchedule, overview: ClassScheduleOverview)` (dòng 30); `ScheduleHistoryModal({ classId, className, onClose, }: { classId: string; className: string; onClose: () => void; })` (dòng 48).

Exports: `ScheduleHistoryModal` (48).

### edutrack_fe/components/classes/student-detail-modal.tsx

[edutrack_fe/components/classes/student-detail-modal.tsx](../../edutrack_fe/components/classes/student-detail-modal.tsx) — 541 dòng.

Dependencies: `lucide-react`, `react`, `react`, `@/lib/api/school`, `@/types/school`, `./classroom-utils`, `./classroom-ui`, `./student-profile-panel`, `./classroom-manager.module.css`.

Functions: `StudentDetailModal({ actions, classroom, onClose, onIssueReceipt, onIssueMultiClassReceipt, receiptActionLoading = false, student, }: { actions?: ReactNode; classroom?: ClassroomDetail \| null; onClose: () => void; onIssueReceipt?: (student: Student) => void; onIssueMultiClassReceipt?: (student: Student) => void; receiptActionLoading?: boolean; student: Student; })` (dòng 46); `StudentReceiptContent({ candidates, classroom, error, isLoading, onIssueReceipt, onIssueMultiClassReceipt, onReload, receiptActionLoading, receipts, }: { candidates: BillingCandidates \| null; classroom?: ClassroomDetail \| null; error: string; isLoading: boolean; onIssueReceipt?: () => void; onIssueMultiClassReceipt?: () => void; onReload: () => void; receiptActionLoading: boolean; receipts: ReceiptListItem[]; })` (dòng 175); `DetailTabButton({ active, children, icon, onClick, }: { active: boolean; children: ReactNode; icon: ReactNode; onClick: () => void; })` (dòng 379); `MiniMetric({ label, value }: { label: string; value: string })` (dòng 405); `PaymentStatusPill({ status }: { status: PaymentStatus })` (dòng 418); `getPaymentLabel(status: PaymentStatus)` (dòng 435); `getStudentReceiptFilterOptions(receipts: ReceiptListItem[])` (dòng 446); `filterStudentReceipts(receipts: ReceiptListItem[], filter: string)` (dòng 476); `getReceiptClassSnapshots(receipt: ReceiptListItem)` (dòng 498); `SectionTitle({ children, icon, }: { children: ReactNode; icon: ReactNode; })` (dòng 513); `formatDate(value?: string)` (dòng 528).

Exports: `StudentDetailModal` (46).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 42
type StudentDetailTab = "profile" | "receipts";
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 75: `schoolApi.listReceipts({ studentId: student.id, })`
- Dòng 79: `schoolApi.getBillingCandidates(classroom.id, student.id)`

### edutrack_fe/components/classes/student-form-fields.tsx

[edutrack_fe/components/classes/student-form-fields.tsx](../../edutrack_fe/components/classes/student-form-fields.tsx) — 355 dòng.

Dependencies: `lucide-react`, `react`, `react`, `@/components/ui/select-picker`, `@/types/school`, `./classroom-types`, `./classroom-utils`, `./classroom-ui`.

Functions: `StudentFormFields({ avatarPreviewUrl, disabled, form, isUploadingAvatar, onAvatarUpload, onChange, showStatus = false, }: { avatarPreviewUrl?: string; disabled?: boolean; form: StudentFormState; isUploadingAvatar: boolean; onAvatarUpload: (event: ChangeEvent<HTMLInputElement>) => void; onChange: (form: StudentFormState) => void; showStatus?: boolean; })` (dòng 48); `StudentFormSelect({ disabled, icon, label, onChange, options, value, }: { disabled?: boolean; icon?: ReactNode; label: string; onChange: (value: string) => void; options: SelectPickerOption[]; value: string; })` (dòng 324).

Exports: `StudentFormFields` (48).

### edutrack_fe/components/classes/student-picker-modal.tsx

[edutrack_fe/components/classes/student-picker-modal.tsx](../../edutrack_fe/components/classes/student-picker-modal.tsx) — 445 dòng.

Dependencies: `lucide-react`, `react`, `react`, `@/lib/api/school`, `@/types/school`, `./classroom-types`, `./classroom-utils`, `./classroom-ui`, `./student-form-fields`, `./use-deferred-student-avatar-upload`.

Functions: `StudentPickerModal({ classroom, onAdded, onClose, onError, }: { classroom: ClassroomDetail; onAdded: (message: string) => void; onClose: () => void; onError: (message: string) => void; })` (dòng 31); `StudentOption({ isInClass, isSelected, onToggle, student, }: { isInClass: boolean; isSelected: boolean; onToggle: () => void; student: Student; })` (dòng 395).

Exports: `StudentPickerModal` (31).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 27
type AddMode = "existing" | "new";
// line 28
type PendingStudentAction =
  { students: Student[]; type: "enroll" } | { type: "create" };
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 82: `schoolApi.searchStudents(search)`
- Dòng 108: `schoolApi.enrollExistingStudents(classroom.id, studentsToEnroll.map((student) => student.id))`
- Dòng 177: `schoolApi.createStudentAndEnroll(classroom.id, payload)`

### edutrack_fe/components/classes/student-profile-panel.tsx

[edutrack_fe/components/classes/student-profile-panel.tsx](../../edutrack_fe/components/classes/student-profile-panel.tsx) — 242 dòng.

Dependencies: `lucide-react`, `react`, `@/types/school`, `./classroom-utils`, `./classroom-ui`.

Functions: `StudentIdentityPanel({ actions, student, }: { actions?: ReactNode; student: Student; })` (dòng 24); `StudentProfileContent({ student }: { student: Student })` (dòng 68); `StudentStatus({ status }: { status: Student["status"] })` (dòng 143); `ProfileSection({ children, columns = 2, icon, title, }: { children: ReactNode; columns?: 1 \| 2; icon: ReactNode; title: string; })` (dòng 163); `DetailItem({ icon, label, value, wide = false, }: { icon: ReactNode; label: string; value?: string; wide?: boolean; })` (dòng 193); `formatProfileDate(value?: string)` (dòng 233).

Exports: `StudentIdentityPanel` (24), `StudentProfileContent` (68).

### edutrack_fe/components/classes/tuition/billing-student-list.tsx

[edutrack_fe/components/classes/tuition/billing-student-list.tsx](../../edutrack_fe/components/classes/tuition/billing-student-list.tsx) — 160 dòng.

Dependencies: `lucide-react`, `@/components/classes/classroom-ui`, `@/components/classes/classroom-utils`, `@/types/school`, `./receipt-dialogs`.

Functions: `BillingStudentList({ onIssue, students, }: { onIssue: (row: BillingOverviewStudent) => void; students: BillingOverviewStudent[]; })` (dòng 16).

Exports: `BillingStudentList` (16).

### edutrack_fe/components/classes/tuition/price-history-modal.tsx

[edutrack_fe/components/classes/tuition/price-history-modal.tsx](../../edutrack_fe/components/classes/tuition/price-history-modal.tsx) — 203 dòng.

Dependencies: `lucide-react`, `react`, `@/lib/api/school`, `@/types/school`, `../classroom-ui`, `../classroom-utils`, `./receipt-dialogs`.

Functions: `PriceHistoryModal({ classId, className, onClose, onDeleted, }: { classId: string; className: string; onClose: () => void; onDeleted: (classroom: Classroom) => void; })` (dòng 21).

Exports: `PriceHistoryModal` (21).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 46: `schoolApi.deleteClassPriceVersion(classId, versionToDelete.id)`

### edutrack_fe/components/classes/tuition/receipt-dialogs.tsx

[edutrack_fe/components/classes/tuition/receipt-dialogs.tsx](../../edutrack_fe/components/classes/tuition/receipt-dialogs.tsx) — 1115 dòng.

Dependencies: `lucide-react`, `react`, `react`, `react-dom`, `@/types/invoice-template`, `../receipt-template-picker`, `@/types/school`, `../classroom-utils`, `../classroom-manager.module.css`, `../classroom-ui`, `./tuition-metric`.

Functions: `IssueReceiptModal({ selectedTemplate, onTemplateChange, candidates, discountAmount, form, issueMode, isCandidateLoading, isIssuing, isPreviewing, onClose, onFormChange, onLoadCandidates, onPreview, onRequestIssue, onSelectAll, onToggleClass, onToggleEntry, selectedPeriod, selectedClassIds, selectedSubtotal, selectedTotal, selectedTuitionIds, student, studentBillingOverview, }: { selectedTemplate: InvoiceTemplate \| null; onTemplateChange: (template: InvoiceTemplate \| null) => void; candidates: BillingCandidates \| null; discountAmount: number; form: IssueFormState; issueMode: IssueMode; isCandidateLoading: boolean; isIssuing: boolean; isPreviewing: boolean; onClose: () => void; onFormChange: (form: IssueFormState) => void; onLoadCandidates: () => void; onPreview: () => void; onRequestIssue: () => void; onSelectAll: (checked: boolean) => void; onToggleClass: (classId: string) => void; onToggleEntry: (tuitionEntryId: string) => void; selectedPeriod: { from: string; to: string } \| null; selectedClassIds: string[]; selectedSubtotal: number; selectedTotal: number; selectedTuitionIds: string[]; student: Student; studentBillingOverview: StudentBillingOverview \| null; })` (dòng 111); `getReceiptPreviewLoadingHtml()` (dòng 574); `getReceiptPreviewErrorHtml()` (dòng 624); `PaymentModal({ form, isLoading, onChange, onClose, onSubmit, receipt, }: { form: PaymentFormState; isLoading: boolean; onChange: (form: PaymentFormState) => void; onClose: () => void; onSubmit: () => void; receipt: ReceiptListItem; })` (dòng 663); `SelectField({ label, onChange, options, value, }: { label: string; onChange: (value: string) => void; options: ReadonlyArray<SelectOption>; value: string; })` (dòng 771); `CurrencyField({ label, onChange, value, }: { label: string; onChange: (value: string) => void; value: string; })` (dòng 928); `SummaryLine({ label, strong = false, value, }: { label: string; strong?: boolean; value: string; })` (dòng 960); `StatusPill({ children, tone, }: { children: React.ReactNode; tone: "danger" \| "neutral" \| "success" \| "warning"; })` (dòng 981); `getTuitionEntriesPeriod(entries: BillingCandidates["tuitionEntries"])` (dòng 1005); `getTuitionEntryLessonText(entry: BillingCandidates["tuitionEntries"][number])` (dòng 1023); `uniqueNonEmpty(values: unknown[])` (dòng 1036); `toDateInputValue(value?: string \| Date \| null)` (dòng 1051); `buildPriceForm(classroom: Classroom): PriceFormState` (dòng 1070); `formatDateInput(value?: string)` (dòng 1080); `handleProofFile(event: ChangeEvent<HTMLInputElement>, form: PaymentFormState, onChange: (form: PaymentFormState) => void)` (dòng 1084); `formatDate(value?: string)` (dòng 1097).

Exports: `BillingFilterState` (45), `IssueFormState` (50), `PaymentFormState` (60), `PriceFormState` (68), `SelectOption` (74), `IssueMode` (80), `initialFilters` (82), `initialIssueForm` (87), `BULK_RECEIPT_DOWNLOAD_ID` (108), `IssueReceiptModal` (111), `getReceiptPreviewLoadingHtml` (574), `getReceiptPreviewErrorHtml` (624), `PaymentModal` (663), `CurrencyField` (928), `StatusPill` (981), `getTuitionEntriesPeriod` (1005), `toDateInputValue` (1051), `buildPriceForm` (1070), `formatDateInput` (1080).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 45
export type BillingFilterState = {
  fromDate: string;
  toDate: string;
};
// line 50
export type IssueFormState = BillingFilterState & {
  dueDate: string;
  discountAmount: string;
  adjustmentAmount: string;
  strengthsComment: string;
  improvementsComment: string;
  generalComment: string;
  paymentNote: string;
};
// line 60
export type PaymentFormState = {
  paymentStatus: Exclude<PaymentStatus, "cancelled">;
  paidAmount: string;
  paidAt: string;
  paymentNote: string;
  proofFile: File | null;
};
// line 68
export type PriceFormState = {
  regularPrice: string;
  makeupPrice: string;
  priceEffectiveFrom: string;
};
// line 74
export type SelectOption = {
  icon?: ReactNode;
  label: string;
  value: string;
};
// line 80
export type IssueMode = "class" | "multi_class";
```

### edutrack_fe/components/classes/tuition/receipt-history.tsx

[edutrack_fe/components/classes/tuition/receipt-history.tsx](../../edutrack_fe/components/classes/tuition/receipt-history.tsx) — 609 dòng.

Dependencies: `lucide-react`, `react`, `@/components/classes/classroom-ui`, `@/components/classes/classroom-utils`, `@/components/ui/select-picker`, `@/types/school`.

Functions: `ReceiptHistory({ isMutatingReceipt, onBulkDownload, onCancel, onDownload, onPayment, onRetryPdf, onView, receipts, }: { isMutatingReceipt: string; onBulkDownload: (receipts: ReceiptListItem[]) => void; onCancel: (receipt: ReceiptListItem) => void; onDownload: (receipt: ReceiptListItem) => void; onPayment: (receipt: ReceiptListItem) => void; onRetryPdf: (receipt: ReceiptListItem) => void; onView: (receipt: ReceiptListItem) => void; receipts: ReceiptListItem[]; })` (dòng 22); `ReceiptActions({ className = "", isMutatingReceipt, onCancel, onDownload, onPayment, onRetryPdf, onView, receipt, }: { className?: string; isMutatingReceipt: string; onCancel: (receipt: ReceiptListItem) => void; onDownload: (receipt: ReceiptListItem) => void; onPayment: (receipt: ReceiptListItem) => void; onRetryPdf: (receipt: ReceiptListItem) => void; onView: (receipt: ReceiptListItem) => void; receipt: ReceiptListItem; })` (dòng 330); `SelectField({ label, onChange, options, value, }: { label: string; onChange: (value: string) => void; options: ReadonlyArray<SelectOption>; value: string; })` (dòng 407); `StatusPill({ children, tone, }: { children: React.ReactNode; tone: "danger" \| "neutral" \| "success" \| "warning"; })` (dòng 435); `IconButton({ children, danger = false, disabled, label, onClick, }: { children: React.ReactNode; danger?: boolean; disabled?: boolean; label: string; onClick: () => void; })` (dòng 458); `getReceiptPeriodOptions(receipts: ReceiptListItem[])` (dòng 489); `getReceiptPeriodSummary(key: string, label: string, receipts: ReceiptListItem[])` (dòng 526); `getReceiptPeriodKey(receipt: ReceiptListItem)` (dòng 539); `toDateInputValue(value?: string \| Date \| null)` (dòng 545); `formatDate(value?: string)` (dòng 564); `getPaymentLabel(status: PaymentStatus)` (dòng 583); `getPaymentTone(status: PaymentStatus)` (dòng 594).

Exports: `ReceiptHistory` (22).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 402
type SelectOption = {
  label: string;
  value: string;
};
```

### edutrack_fe/components/classes/tuition/tuition-metric.tsx

[edutrack_fe/components/classes/tuition/tuition-metric.tsx](../../edutrack_fe/components/classes/tuition/tuition-metric.tsx) — 66 dòng.

Dependencies: `react`.

Functions: `TuitionMetric({ icon, label, tone, value, }: { icon: ReactNode; label: string; tone: TuitionMetricTone; value: string; })` (dòng 31).

Exports: `TuitionMetric` (31).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
type TuitionMetricTone = "primary" | "info" | "warning" | "success";
```

### edutrack_fe/components/classes/use-deferred-class-image-upload.ts

[edutrack_fe/components/classes/use-deferred-class-image-upload.ts](../../edutrack_fe/components/classes/use-deferred-class-image-upload.ts) — 95 dòng.

Dependencies: `react`, `react`, `@/lib/api/school`.

Functions: `useDeferredClassImageUpload()` (dòng 9).

Exports: `useDeferredClassImageUpload` (9).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 78: `schoolApi.uploadClassImage(classImageFile)`

### edutrack_fe/components/classes/use-deferred-student-avatar-upload.ts

[edutrack_fe/components/classes/use-deferred-student-avatar-upload.ts](../../edutrack_fe/components/classes/use-deferred-student-avatar-upload.ts) — 79 dòng.

Dependencies: `react`, `react`, `@/lib/api/school`.

Functions: `useDeferredStudentAvatarUpload()` (dòng 9).

Exports: `useDeferredStudentAvatarUpload` (9).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 63: `schoolApi.uploadStudentAvatar(avatarFile)`

### edutrack_fe/components/dashboard/dashboard-overview.tsx

[edutrack_fe/components/dashboard/dashboard-overview.tsx](../../edutrack_fe/components/dashboard/dashboard-overview.tsx) — 991 dòng.

Dependencies: `next/link`, `lucide-react`, `react`, `@/components/layout/dashboard-shell`, `@/components/classes/classroom-utils`, `@/lib/api/school`, `@/lib/files/open-pdf-in-new-tab`, `@/components/ui/notice-provider`, `@/components/dashboard/dashboard-welcome-panel`, `@/components/dashboard/yearly-revenue-chart`, `@/components/classes/classroom-ui`, `@/types/school`.

Functions: `DashboardOverview()` (dòng 67); `StatsGrid({ overview }: { overview: DashboardOverviewData })` (dòng 211); `TodayLessonsPanel({ compact = false, lessons, today, }: { compact?: boolean; lessons: DashboardTodayLesson[]; today: string; })` (dòng 289); `TodayLessonItem({ compact = false, lesson, }: { compact?: boolean; lesson: DashboardTodayLesson; })` (dòng 345); `RevenuePanel({ revenue, }: { revenue: DashboardOverviewData["revenue"]; })` (dòng 455); `RevenueMetric({ description, icon, label, tone, value, }: { description: string; icon: React.ReactNode; label: string; tone: "amber" \| "brand" \| "emerald" \| "violet"; value: string; })` (dòng 529); `PendingPaymentsPanel({ isSavingPayment, onConfirmPayment, openingReceiptId, onViewPdf, payments, }: { isSavingPayment: boolean; onConfirmPayment: (payment: DashboardPendingPayment) => void; openingReceiptId: string; onViewPdf: (receiptId: string) => void; payments: DashboardPendingPayment[]; })` (dòng 591); `PendingPaymentItem({ isSavingPayment, onConfirmPayment, isOpeningPdf, onViewPdf, payment, }: { isSavingPayment: boolean; onConfirmPayment: (payment: DashboardPendingPayment) => void; isOpeningPdf: boolean; onViewPdf: (receiptId: string) => void; payment: DashboardPendingPayment; })` (dòng 650); `PanelHeader({ actionHref, actionLabel, compact = false, description, icon, title, }: { actionHref: string; actionLabel: string; compact?: boolean; description: string; icon: React.ReactNode; title: string; })` (dòng 764); `StatusBadge({ label, tone }: { label: string; tone: StatTone })` (dòng 809); `EmptyState({ icon, text, title, }: { icon: React.ReactNode; text: string; title: string; })` (dòng 828); `ErrorPanel({ message, onRetry, }: { message: string; onRetry: () => void; })` (dòng 854); `DashboardSkeleton()` (dòng 887); `getLessonStatusTone(label: string): StatTone` (dòng 907); `getPaymentLabel(status: PaymentStatus)` (dòng 923); `getPaymentTone(status: PaymentStatus): StatTone` (dòng 939); `formatDate(value?: string \| null)` (dòng 955); `formatCurrentMonthLabel()` (dòng 974); `getInitial(value: string)` (dòng 988).

Exports: `DashboardOverview` (67).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 42
type StatTone = "brand" | "sky" | "emerald" | "amber" | "rose";
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 85: `schoolApi.getDashboardOverview()`
- Dòng 106: `schoolApi.updateReceiptPayment(paymentToConfirm.id, { paymentStatus: "paid", paidAmount: paymentToConfirm.totalAmount, })`
- Dòng 142: `schoolApi.getReceiptDownload(receiptId, signal)`

### edutrack_fe/components/dashboard/dashboard-welcome-panel.tsx

[edutrack_fe/components/dashboard/dashboard-welcome-panel.tsx](../../edutrack_fe/components/dashboard/dashboard-welcome-panel.tsx) — 159 dòng.

Dependencies: `next/link`, `lucide-react`, `@/components/classes/classroom-utils`.

Functions: `WelcomePanel({ error, isLoading, onReload, pendingAmount, pendingPaymentCount, unreadNotificationCount, userName, }: { error: string; isLoading: boolean; onReload: () => void; pendingAmount: number; pendingPaymentCount: number; unreadNotificationCount: number; userName: string; })` (dòng 16).

Exports: `WelcomePanel` (16).

### edutrack_fe/components/dashboard/feature-placeholder.tsx

[edutrack_fe/components/dashboard/feature-placeholder.tsx](../../edutrack_fe/components/dashboard/feature-placeholder.tsx) — 50 dòng.

Dependencies: `lucide-react`.

Functions: `FeaturePlaceholder({ description, emptyText, emptyTitle, eyebrow, icon: Icon, title, }: FeaturePlaceholderProps)` (dòng 12).

Exports: `FeaturePlaceholder` (12).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
type FeaturePlaceholderProps = {
  emptyText: string;
  emptyTitle: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
};
```

### edutrack_fe/components/dashboard/yearly-revenue-chart.tsx

[edutrack_fe/components/dashboard/yearly-revenue-chart.tsx](../../edutrack_fe/components/dashboard/yearly-revenue-chart.tsx) — 417 dòng.

Dependencies: `react`, `@/components/classes/classroom-utils`, `@/lib/api/school`, `@/components/ui/select-picker`, `@/types/school`.

Functions: `YearlyRevenueChart({ revenue, }: { revenue: DashboardOverviewData["revenue"]; })` (dòng 15); `getChartAxisMax(value: number)` (dòng 385); `formatAxisMoney(value: number)` (dòng 394); `formatCompactMoney(value: number)` (dòng 408); `trimDecimal(value: number)` (dòng 412).

Exports: `YearlyRevenueChart` (15).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 67: `schoolApi.getDashboardRevenue(selectedYear, controller.signal)`

### edutrack_fe/components/invoice-designer/component-sidebar.tsx

[edutrack_fe/components/invoice-designer/component-sidebar.tsx](../../edutrack_fe/components/invoice-designer/component-sidebar.tsx) — 91 dòng.

Dependencies: `grapesjs`, `react`, `lucide-react`, `./designer-toolbar`, `./invoice-designer.module.css`.

Functions: `ComponentSidebar({ editor, onClose, onImages, }: { editor: Editor \| null; onClose: () => void; onImages: () => void; })` (dòng 7).

Exports: `ComponentSidebar` (7).

### edutrack_fe/components/invoice-designer/configs/blocks.config.ts

[edutrack_fe/components/invoice-designer/configs/blocks.config.ts](../../edutrack_fe/components/invoice-designer/configs/blocks.config.ts) — 106 dòng.

Dependencies: `grapesjs`, `lucide-react`, `react`, `react-dom/server`.

Functions: `registerBlocks(editor: Editor)` (dòng 13).

Exports: `BASIC_BLOCKS` (6), `registerBlocks` (13).

### edutrack_fe/components/invoice-designer/configs/grapesjs.config.ts

[edutrack_fe/components/invoice-designer/configs/grapesjs.config.ts](../../edutrack_fe/components/invoice-designer/configs/grapesjs.config.ts) — 259 dòng.

Dependencies: `grapesjs`, `./blocks.config`, `@/types/invoice-template`, `./regions.config`.

Functions: `getInvoicePage(editor: Editor): Component \| undefined` (dòng 29); `documentScroll(document: Document, noScroll?: boolean)` (dòng 33); `stableResizeOptions(editor: Editor, ratioDefault = false)` (dòng 42); `configureInvoiceEditor(editor: Editor, registry: InvoiceRegionRegistry)` (dòng 90); `invoiceEditorConfig(container: HTMLElement, registry: InvoiceRegionRegistry): EditorConfig` (dòng 205).

Exports: `A4_WIDTH` (25), `A4_HEIGHT` (26), `PAGE_CSS` (27), `getInvoicePage` (29), `configureInvoiceEditor` (90), `invoiceEditorConfig` (205).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 10
type ResizePositionOptions = { noScroll?: boolean };
// line 11
type ResizePosition = {
  top: number;
  left: number;
  width: number;
  height: number;
};
```

### edutrack_fe/components/invoice-designer/configs/project-safety.ts

[edutrack_fe/components/invoice-designer/configs/project-safety.ts](../../edutrack_fe/components/invoice-designer/configs/project-safety.ts) — 304 dòng.

Dependencies: `dompurify`, `grapesjs`.

Functions: `safeImageUrl(value: string): string \| null` (dòng 99); `record(value: unknown): Record<string, unknown>` (dòng 115); `safeStyle(value: unknown): Record<string, string>` (dòng 121); `safeCss(css: string): string` (dòng 135); `declarationStyle(declaration: CSSStyleDeclaration)` (dòng 154); `safeAttributes(value: unknown)` (dòng 165); `safeHtml(value: string): string` (dòng 181); `safeComponent(value: unknown): unknown` (dòng 209); `safeSelectors(value: unknown)` (dòng 243); `safeStyles(value: unknown): unknown` (dòng 257); `safeProject(data: Record<string, unknown>): ProjectData` (dòng 284).

Exports: `safeImageUrl` (99), `safeStyle` (121), `safeHtml` (181), `safeProject` (284).

### edutrack_fe/components/invoice-designer/configs/regions.config.ts

[edutrack_fe/components/invoice-designer/configs/regions.config.ts](../../edutrack_fe/components/invoice-designer/configs/regions.config.ts) — 91 dòng.

Dependencies: `grapesjs`, `lucide-react`, `react`, `react-dom/server`, `@/types/invoice-template`.

Functions: `registerRegions(editor: Editor, registry: InvoiceRegionRegistry)` (dòng 12); `lockRegionContents(editor: Editor)` (dòng 64).

Exports: `REGION_EDITOR_CSS` (7), `registerRegions` (12), `lockRegionContents` (64).

### edutrack_fe/components/invoice-designer/designer-dialogs.tsx

[edutrack_fe/components/invoice-designer/designer-dialogs.tsx](../../edutrack_fe/components/invoice-designer/designer-dialogs.tsx) — 171 dòng.

Dependencies: `react`, `lucide-react`, `@/components/classes/classroom-ui`, `@/types/invoice-template`, `./invoice-designer.module.css`.

Functions: `DialogFocus({ children, title, onClose, }: { children: ReactNode; title: string; onClose: () => void; })` (dòng 15); `SaveTemplateDialog({ template, name, saving, onClose, onSave, }: { template: InvoiceTemplate; name: string; saving: boolean; onClose: () => void; onSave: (mode: TemplateSaveMode, name: string) => Promise<boolean>; })` (dòng 74).

Exports: `DialogFocus` (15), `SaveTemplateDialog` (74).

### edutrack_fe/components/invoice-designer/designer-toolbar.tsx

[edutrack_fe/components/invoice-designer/designer-toolbar.tsx](../../edutrack_fe/components/invoice-designer/designer-toolbar.tsx) — 258 dòng.

Dependencies: `next/link`, `lucide-react`, `@/types/invoice-template`, `grapesjs`, `react`, `@/components/ui/select-picker`, `./invoice-designer.module.css`.

Functions: `ToolButton({ label, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode; })` (dòng 23); `DesignerToolbar({ editor, selected, name, setName, dirty, saving, deleting, loading, save, template, templates, selectVersion, onDeleteTemplate, toggleComponents, toggleProperties, componentsOpen, propertiesOpen, focused, toggleFocus, onPreview, }: Props)` (dòng 67).

Exports: `ToolButton` (23), `DesignerToolbar` (67).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 44
type Props = {
  editor: Editor | null;
  selected: Component | null;
  name: string;
  setName: (name: string) => void;
  dirty: boolean;
  saving: boolean;
  deleting: boolean;
  loading: boolean;
  save: () => void;
  template: InvoiceTemplate | null;
  templates: InvoiceTemplate[];
  selectVersion: (id: string) => void;
  onDeleteTemplate: () => void;
  toggleComponents: () => void;
  toggleProperties: () => void;
  componentsOpen: boolean;
  propertiesOpen: boolean;
  focused: boolean;
  toggleFocus: () => void;
  onPreview: () => void;
};
```

Indexes:

- Dòng 200: `selected.index()`

### edutrack_fe/components/invoice-designer/image-library-dialog.tsx

[edutrack_fe/components/invoice-designer/image-library-dialog.tsx](../../edutrack_fe/components/invoice-designer/image-library-dialog.tsx) — 284 dòng.

Dependencies: `react`, `lucide-react`, `@/components/classes/classroom-ui`, `@/lib/api/invoice-images`, `@/types/invoice-template`, `./designer-dialogs`, `./designer-toolbar`, `./invoice-designer.module.css`.

Functions: `ImageLibraryDialog({ onClose, onChoose, }: { onClose: () => void; onChoose: (image: InvoiceImage) => void; })` (dòng 16).

Exports: `ImageLibraryDialog` (16).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 86: `invoiceImagesApi.upload(file)`
- Dòng 226: `invoiceImagesApi.list(cursor)`
- Dòng 263: `invoiceImagesApi.archive(archiving.id)`

### edutrack_fe/components/invoice-designer/invoice-canvas.tsx

[edutrack_fe/components/invoice-designer/invoice-canvas.tsx](../../edutrack_fe/components/invoice-designer/invoice-canvas.tsx) — 179 dòng.

Dependencies: `react`, `grapesjs`, `lucide-react`, `./configs/grapesjs.config`, `./designer-toolbar`, `./invoice-designer.module.css`.

Functions: `InvoiceCanvas({ canvasRef, editor, }: { canvasRef: RefObject<HTMLDivElement \| null>; editor: Editor \| null; })` (dòng 11).

Exports: `InvoiceCanvas` (11).

### edutrack_fe/components/invoice-designer/invoice-designer-loader.tsx

[edutrack_fe/components/invoice-designer/invoice-designer-loader.tsx](../../edutrack_fe/components/invoice-designer/invoice-designer-loader.tsx) — 20 dòng.

Dependencies: `next/dynamic`.

Functions: `InvoiceDesignerLoader()` (dòng 17).

Exports: `InvoiceDesignerLoader` (17).

### edutrack_fe/components/invoice-designer/invoice-designer.tsx

[edutrack_fe/components/invoice-designer/invoice-designer.tsx](../../edutrack_fe/components/invoice-designer/invoice-designer.tsx) — 242 dòng.

Dependencies: `react`, `lucide-react`, `@/components/classes/classroom-ui`, `./designer-dialogs`, `./component-sidebar`, `./designer-toolbar`, `./invoice-canvas`, `./property-panel`, `./use-invoice-designer`, `./invoice-designer.module.css`, `grapesjs`, `@/types/invoice-template`, `./image-library-dialog`, `./template-preview-dialog`, `./configs/project-safety`.

Functions: `InvoiceDesigner()` (dòng 26).

Exports: `InvoiceDesigner` (26).

### edutrack_fe/components/invoice-designer/property-panel.tsx

[edutrack_fe/components/invoice-designer/property-panel.tsx](../../edutrack_fe/components/invoice-designer/property-panel.tsx) — 364 dòng.

Dependencies: `grapesjs`, `react`, `lucide-react`, `@/components/ui/notice-provider`, `./configs/project-safety`, `./designer-toolbar`, `./invoice-designer.module.css`.

Functions: `PropertyPanel({ selected, onClose, onImages, }: { selected: Component \| null; onClose: () => void; onImages: () => void; })` (dòng 18).

Exports: `PropertyPanel` (18).

### edutrack_fe/components/invoice-designer/template-preview-dialog.tsx

[edutrack_fe/components/invoice-designer/template-preview-dialog.tsx](../../edutrack_fe/components/invoice-designer/template-preview-dialog.tsx) — 54 dòng.

Dependencies: `react`, `lucide-react`, `@/components/classes/classroom-ui`, `@/lib/api/invoice-template`, `./designer-dialogs`, `./invoice-designer.module.css`.

Functions: `TemplatePreviewDialog({ html, css, onClose, }: { html: string; css: string; onClose: () => void; })` (dòng 8).

Exports: `TemplatePreviewDialog` (8).

### edutrack_fe/components/invoice-designer/use-invoice-designer.ts

[edutrack_fe/components/invoice-designer/use-invoice-designer.ts](../../edutrack_fe/components/invoice-designer/use-invoice-designer.ts) — 346 dòng.

Dependencies: `grapesjs`, `react`, `next/navigation`, `@/lib/api/invoice-template`, `@/components/ui/notice-provider`, `@/types/invoice-template`, `./configs/grapesjs.config`, `./configs/project-safety`, `./configs/regions.config`.

Functions: `errorMessage(error: unknown)` (dòng 21); `sortTemplates(templates: InvoiceTemplate[])` (dòng 27); `useInvoiceDesigner()` (dòng 41).

Exports: `sortTemplates` (27), `useInvoiceDesigner` (41).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 38
type PendingAction =
  { type: "version"; id: string } | { type: "navigate"; href: string };
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 78: `invoiceTemplateApi.list(controller.signal)`
- Dòng 80: `invoiceTemplateApi.regions(controller.signal)`
- Dòng 191: `invoiceTemplateApi.save(template, { name: trimmedName, basedOnVersion: mode === "new" ? template.id : template.basedOnVersion, editorData: structuredClone(activeEditor.getProjectData()), html: safeHtml(activeEditor, mode)`
- Dòng 283: `invoiceTemplateApi.remove(template.id)`

### edutrack_fe/components/layout/dashboard-shell.tsx

[edutrack_fe/components/layout/dashboard-shell.tsx](../../edutrack_fe/components/layout/dashboard-shell.tsx) — 851 dòng.

Dependencies: `next/image`, `next/link`, `next/dynamic`, `next/navigation`, `lucide-react`, `react`, `@/lib/api/auth`, `@/lib/api/errors`, `@/lib/auth/access-token`, `@/lib/auth/token-storage`, `@/types/user`, `@/components/schedule/ai-schedule-chat-button`, `@/hooks/use-push`.

Functions: `useDashboardUser()` (dòng 152); `useDashboardSession()` (dòng 162); `DashboardShell({ children }: { children: ReactNode })` (dòng 172); `MobileBottomNavigation({ activeHref, isMoreOpen, onCloseMore, onToggleMore, scrollDirection, }: { activeHref: string; isMoreOpen: boolean; onCloseMore: () => void; onToggleMore: () => void; scrollDirection: string; })` (dòng 484); `isUnauthorized(error: unknown)` (dòng 601); `Sidebar({ activeHref, isOpen, onClose, }: { activeHref: string; isOpen: boolean; onClose: () => void; })` (dòng 605); `SidebarGroup({ activeHref, className = "", items, label: groupLabel, onClose, }: { activeHref: string; className?: string; items: NavigationItem[]; label: string; onClose: () => void; })` (dòng 671); `useScrollDirection()` (dòng 722); `Header({ activeNavigation, onOpenSidebar, user, userInitial, scrollDirection, }: { activeNavigation: NavigationItem; onOpenSidebar: () => void; user: User; userInitial: string; scrollDirection: string; })` (dòng 752); `formatHeaderDate()` (dòng 841).

Exports: `useDashboardUser` (152), `useDashboardSession` (162), `DashboardShell` (172).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 65
type NavigationItem = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  group: "main" | "account";
  match: (pathname: string) => boolean;
};
// line 141
type DashboardUserContextValue = {
  updateUser: (user: User) => void;
  user: User;
  logout: () => void;
  push: ReturnType<typeof usePushNotifications>;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 303: `authApi.me(token)`
- Dòng 315: `authApi.refresh()`
- Dòng 370: `authApi.logout()`

### edutrack_fe/components/media/media-history.tsx

[edutrack_fe/components/media/media-history.tsx](../../edutrack_fe/components/media/media-history.tsx) — 118 dòng.

Dependencies: `react`, `lucide-react`, `@/lib/api/profile`, `@/components/ui/notice-provider`.

Functions: `MediaHistory({ onPreview, refreshTrigger, }: { onPreview: (url: string) => void; refreshTrigger: number; })` (dòng 8).

Exports: `MediaHistory` (8).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 45: `profileApi.getMediaHistory()`

### edutrack_fe/components/media/media-trim-slider.tsx

[edutrack_fe/components/media/media-trim-slider.tsx](../../edutrack_fe/components/media/media-trim-slider.tsx) — 110 dòng.

Dependencies: `react`.

Functions: `formatDuration(seconds: number)` (dòng 5); `MediaTrimSlider({ start, end, max, onChange, }: { start: number; end: number; max: number; onChange: (range: { start: number; end: number }) => void; })` (dòng 13).

Exports: `MediaTrimSlider` (13).

### edutrack_fe/components/media/media-upload-board.tsx

[edutrack_fe/components/media/media-upload-board.tsx](../../edutrack_fe/components/media/media-upload-board.tsx) — 525 dòng.

Dependencies: `react`, `lucide-react`, `@/lib/api/profile`, `@/components/profile/profile-qr-crop`, `@/components/ui/notice-provider`, `@/components/media/media-trim-slider`.

Functions: `formatFileSize(size: number)` (dòng 19); `writeString(view: DataView, offset: number, str: string)` (dòng 23); `encodeWav(buffer: AudioBuffer): Blob` (dòng 29); `MediaUploadBoard({ onUploadSuccess }: { onUploadSuccess: (url: string) => void })` (dòng 68).

Exports: `MediaUploadBoard` (68).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 368: `profileApi.uploadMedia(selectedFile)`

### edutrack_fe/components/notifications/push-device-list.tsx

[edutrack_fe/components/notifications/push-device-list.tsx](../../edutrack_fe/components/notifications/push-device-list.tsx) — 72 dòng.

Dependencies: `lucide-react`, `@/types/user`.

Functions: `updatedAt(value: string \| null)` (dòng 11); `PushDeviceList({ devices, currentDeviceId }: { devices: PushDevice[]; currentDeviceId: string \| null; })` (dòng 17).

Exports: `PushDeviceList` (17).

### edutrack_fe/components/notifications/push-notification-panel.tsx

[edutrack_fe/components/notifications/push-notification-panel.tsx](../../edutrack_fe/components/notifications/push-notification-panel.tsx) — 140 dòng.

Dependencies: `react`, `lucide-react`, `@/components/layout/dashboard-shell`, `./push-device-list`, `./push-notification-panel.module.css`.

Functions: `PushNotificationPanel()` (dòng 9).

Exports: `PushNotificationPanel` (9).

### edutrack_fe/components/profile/profile-bank-select.tsx

[edutrack_fe/components/profile/profile-bank-select.tsx](../../edutrack_fe/components/profile/profile-bank-select.tsx) — 69 dòng.

Dependencies: `lucide-react`, `@/components/ui/select-picker`, `@/types/user`.

Functions: `ProfileBankSelect({ banks, disabled, isLoading, onChange, value, }: { banks: PaymentBank[]; disabled: boolean; isLoading: boolean; onChange: (value: string) => void; value: string; })` (dòng 9).

Exports: `ProfileBankSelect` (9).

### edutrack_fe/components/profile/profile-page.tsx

[edutrack_fe/components/profile/profile-page.tsx](../../edutrack_fe/components/profile/profile-page.tsx) — 851 dòng.

Dependencies: `lucide-react`, `react`, `react`, `@/components/layout/dashboard-shell`, `@/lib/api/client`, `@/lib/api/profile`, `@/components/classes/classroom-ui`, `@/components/ui/notice-provider`, `@/components/classes/classroom-utils`, `@/components/profile/profile-qr-crop`, `@/components/profile/profile-utils`, `@/components/profile/profile-sections`, `@/types/user`.

Functions: `ProfilePage()` (dòng 71); `ImagePreviewDialog({ alt, onClose, title, url, }: { alt: string; onClose: () => void; title: string; url: string; })` (dòng 795); `isPaymentQrInfoNotFoundError(error: unknown): error is ApiError` (dòng 838); `getPaymentQrWarningDescription(error: ApiError)` (dòng 844); `normalizeBankAccountNumber(value: string)` (dòng 848).

Exports: `ProfilePage` (71).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 59
type PendingQrUpload = {
  file: File;
  qrContent?: string;
  warningDescription?: string;
};
// line 65
type PreviewImage = {
  alt: string;
  title: string;
  url: string;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 154: `profileApi.getBanks()`
- Dòng 189: `profileApi.getPaymentQrBlob()`
- Dòng 317: `profileApi.uploadTeacherAvatar(avatarFile)`
- Dòng 321: `profileApi.updateProfile(payload)`
- Dòng 421: `profileApi.changePassword({ currentPassword: passwordForm.currentPassword, newPassword: passwordForm.newPassword, })`
- Dòng 538: `profileApi.uploadPaymentQr(croppedQrFile, qrContent)`
- Dòng 575: `profileApi.uploadPaymentQr(pendingQrUpload.file, pendingQrUpload.qrContent, true)`
- Dòng 613: `profileApi.removePaymentQr()`

### edutrack_fe/components/profile/profile-qr-crop.tsx

[edutrack_fe/components/profile/profile-qr-crop.tsx](../../edutrack_fe/components/profile/profile-qr-crop.tsx) — 324 dòng.

Dependencies: `lucide-react`, `react`.

Functions: `QrCropBox({ crop, onChange, }: { crop: QrCropState; onChange: (crop: QrCropState) => void; })` (dòng 39); `CropHandle({ mode, onPointerDown, }: { mode: QrCropDragMode; onPointerDown: ( mode: QrCropDragMode, event: ReactPointerEvent<HTMLButtonElement>, ) => void; })` (dòng 145); `QrCropToolbar({ onReset }: { onReset: () => void })` (dòng 172); `getEdgeHandleClassName(mode: QrCropDragMode)` (dòng 190); `getCornerHandleClassName(mode: QrCropDragMode)` (dòng 208); `getCropHandleLabel(mode: QrCropDragMode)` (dòng 226); `normalizeQrCrop(crop: QrCropState): QrCropState` (dòng 242); `resizeQrCrop(crop: QrCropState, mode: QrCropDragMode, deltaX: number, deltaY: number)` (dòng 254); `clampNumber(value: number, min: number, max: number)` (dòng 317).

Exports: `QrCropState` (11), `QrCropBox` (39), `QrCropToolbar` (172), `normalizeQrCrop` (242).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 11
export type QrCropState = {
  height: number;
  width: number;
  x: number;
  y: number;
};
// line 18
type QrCropDragMode =
  | "move"
  | "top"
  | "right"
  | "bottom"
  | "left"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";
// line 29
type QrCropDragState = {
  containerHeight: number;
  containerWidth: number;
  crop: QrCropState;
  mode: QrCropDragMode;
  pointerId: number;
  startClientX: number;
  startClientY: number;
};
```

### edutrack_fe/components/profile/profile-sections.tsx

[edutrack_fe/components/profile/profile-sections.tsx](../../edutrack_fe/components/profile/profile-sections.tsx) — 808 dòng.

Dependencies: `lucide-react`, `react`, `@/types/user`, `@/components/classes/classroom-ui`, `@/components/profile/profile-bank-select`, `@/components/profile/profile-qr-crop`, `@/components/profile/profile-utils`.

Functions: `TeacherProfileCard({ avatarFileName, avatarPreviewUrl, isEditing, isSaving, onAvatarFileChange, onAvatarPreview, onResetAvatar, userInitial, }: { avatarFileName: string; avatarPreviewUrl: string; isEditing: boolean; isSaving: boolean; onAvatarFileChange: (event: ChangeEvent<HTMLInputElement>) => void; onAvatarPreview: () => void; onResetAvatar: () => void; userInitial: string; })` (dòng 62); `ProfileEditFields({ banks, form, isBanksLoading, onAvatarUrlChange, onBankAccountNumberChange, onBankChange, onChange, userEmail, }: { banks: PaymentBank[]; form: ProfileFormState; isBanksLoading: boolean; onAvatarUrlChange: (avatarUrl: string) => void; onBankAccountNumberChange: (accountNumber: string) => void; onBankChange: (bankBin: string) => void; onChange: (form: ProfileFormState) => void; userEmail: string; })` (dòng 142); `ProfileReadonlyFields({ user }: { user: User })` (dòng 268); `ReadonlyItem({ children, className = "", icon, label, tone = "brand", wrapMode = "normal", }: { children: ReactNode; className?: string; icon: ReactNode; label: string; tone?: "amber" \| "brand" \| "emerald" \| "rose" \| "sky" \| "slate" \| "violet"; wrapMode?: "normal" \| "anywhere"; })` (dòng 336); `PaymentQrPanel({ isBusy, isQrLoading, isRemovingQr, isUploadingQr, onQrCropChange, onQrFileChange, onQrPreview, onRemoveQr, onResetQr, onSubmit, qrCrop, qrFile, qrFileName, qrPreviewUrl, user, }: { isBusy: boolean; isQrLoading: boolean; isRemovingQr: boolean; isUploadingQr: boolean; onQrCropChange: (crop: QrCropState) => void; onQrFileChange: (event: ChangeEvent<HTMLInputElement>) => void; onQrPreview: () => void; onRemoveQr: () => void; onResetQr: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; qrCrop: QrCropState; qrFile: File \| null; qrFileName: string; qrPreviewUrl: string; user: User; })` (dòng 386); `PasswordPanel({ form, isBusy, isChangingPassword, isOpen, onChange, onClose, onOpen, onSubmit, onToggleShowPassword, showPassword, }: { form: PasswordFormState; isBusy: boolean; isChangingPassword: boolean; isOpen: boolean; onChange: (form: PasswordFormState) => void; onClose: () => void; onOpen: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; onToggleShowPassword: () => void; showPassword: boolean; })` (dòng 578); `PasswordInput({ label, onChange, showPassword, value, }: { label: string; onChange: (value: string) => void; showPassword: boolean; value: string; })` (dòng 719); `SystemSettingsPanel({ onLogout, }: { onLogout: () => void; })` (dòng 743).

Exports: `INITIAL_QR_CROP` (49), `PasswordFormState` (56), `TeacherProfileCard` (62), `ProfileEditFields` (142), `ProfileReadonlyFields` (268), `PaymentQrPanel` (386), `PasswordPanel` (578), `SystemSettingsPanel` (743).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 56
export type PasswordFormState = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};
```

### edutrack_fe/components/profile/profile-utils.ts

[edutrack_fe/components/profile/profile-utils.ts](../../edutrack_fe/components/profile/profile-utils.ts) — 250 dòng.

Dependencies: `@/types/user`, `jsqr`, `@/components/profile/profile-qr-crop`.

Functions: `buildProfileForm(user: User): ProfileFormState` (dòng 35); `buildProfilePayload(form: ProfileFormState): UpdateProfilePayload` (dòng 48); `getConfirmConfig(action: ConfirmAction, handlers: { hasAvatarFile: boolean; isChangingPassword: boolean; isRemovingQr: boolean; isSavingProfile: boolean; isUploadingQr: boolean; onChangePassword: () => void; onRemoveQr: () => void; onSaveProfile: () => void; onUploadUnrecognizedQr: () => void; onUploadQr: () => void; unrecognizedPaymentQrDescription?: string; }): ConfirmDialogConfig` (dòng 63); `createCroppedQrFile(file: File, crop: QrCropState)` (dòng 129); `decodeQrContent(file: File)` (dòng 185); `loadImageFromFile(file: File)` (dòng 214); `getCanvasOutputType(fileType: string)` (dòng 231); `formatFileSize(size?: number)` (dòng 239).

Exports: `ProfileFormState` (8), `ConfirmAction` (19), `ConfirmDialogConfig` (26), `buildProfileForm` (35), `buildProfilePayload` (48), `getConfirmConfig` (63), `createCroppedQrFile` (129), `decodeQrContent` (185), `formatFileSize` (239).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 8
export type ProfileFormState = {
  fullName: string;
  avatarUrl: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankBin: string;
  phone: string;
  address: string;
  bio: string;
};
// line 19
export type ConfirmAction =
  | "profile"
  | "password"
  | "paymentQr"
  | "unrecognizedPaymentQr"
  | "removePaymentQr";
// line 26
export type ConfirmDialogConfig = {
  confirmText: string;
  description: string;
  isLoading: boolean;
  onConfirm: () => void;
  title: string;
  tone?: "danger";
};
```

### edutrack_fe/components/public/information-page.tsx

[edutrack_fe/components/public/information-page.tsx](../../edutrack_fe/components/public/information-page.tsx) — 25 dòng.

Dependencies: `react`.

Functions: `InformationPage({ title, description, children, }: { title: string; description: string; children: ReactNode; })` (dòng 3).

Exports: `InformationPage` (3).

### edutrack_fe/components/pwa/install-prompt.tsx

[edutrack_fe/components/pwa/install-prompt.tsx](../../edutrack_fe/components/pwa/install-prompt.tsx) — 181 dòng.

Dependencies: `react`.

Functions: `PWAInstallPrompt()` (dòng 11).

Exports: `PWAInstallPrompt` (11).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 6
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}
```

### edutrack_fe/components/pwa/service-worker-registration.tsx

[edutrack_fe/components/pwa/service-worker-registration.tsx](../../edutrack_fe/components/pwa/service-worker-registration.tsx) — 28 dòng.

Dependencies: `react`.

Functions: `ServiceWorkerRegistration()` (dòng 5).

Exports: `ServiceWorkerRegistration` (5).

### edutrack_fe/components/schedule/ai-schedule-chat-button.tsx

[edutrack_fe/components/schedule/ai-schedule-chat-button.tsx](../../edutrack_fe/components/schedule/ai-schedule-chat-button.tsx) — 98 dòng.

Dependencies: `lucide-react`, `react`, `./ai-schedule-chat-position`, `./ai-schedule-chat.module.css`.

Functions: `AiScheduleChatButton({ onClick }: { onClick: () => void })` (dòng 13).

Exports: `AiScheduleChatButton` (13).

### edutrack_fe/components/schedule/ai-schedule-chat-position.ts

[edutrack_fe/components/schedule/ai-schedule-chat-position.ts](../../edutrack_fe/components/schedule/ai-schedule-chat-position.ts) — 2 dòng.

Exports: `fabPosition` (1).

### edutrack_fe/components/schedule/ai-schedule-chat.tsx

[edutrack_fe/components/schedule/ai-schedule-chat.tsx](../../edutrack_fe/components/schedule/ai-schedule-chat.tsx) — 556 dòng.

Dependencies: `lucide-react`, `react`, `@/lib/api/school`, `@/types/school`, `./ai-schedule-chat.module.css`, `./ai-schedule-chat-position`.

Functions: `AiScheduleChat({ onClose }: { onClose: () => void })` (dòng 69).

Exports: `AiScheduleChat` (69).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 28
type ChatState =
  | { phase: "init" }
  | { phase: "loading" }
  | { phase: "ready"; sessionId: string; greeting: string }
  | { phase: "error"; message: string };
// line 34
type SpeechRecognitionResultLike = {
  isFinal: boolean;
  0: { transcript: string };
};
// line 39
type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
};
// line 44
type SpeechRecognitionErrorLike = {
  error: string;
};
// line 48
type SpeechRecognitionInstance = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorLike) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onstart: (() => void) | null;
  start: () => void;
  stop: () => void;
};
// line 60
type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 134: `schoolApi.createAiScheduleSession()`
- Dòng 163: `schoolApi.getAiScheduleSession(sessionId)`
- Dòng 206: `schoolApi.listAiScheduleSessions()`
- Dòng 234: `schoolApi.sendAiScheduleMessage(chatState.sessionId, userMessage)`

### edutrack_fe/components/schedule/schedule-availability-picker.tsx

[edutrack_fe/components/schedule/schedule-availability-picker.tsx](../../edutrack_fe/components/schedule/schedule-availability-picker.tsx) — 197 dòng.

Dependencies: `lucide-react`, `react`, `@/lib/api/school`, `@/types/school`, `./schedule-conflict-feedback`, `./schedule-planning.module.css`.

Functions: `maskTime(value: string)` (dòng 23); `ScheduleAvailabilityPicker({ context, onSelect, reservedSlots = [], }: { context: Context; onSelect: (slot: ScheduleTimeSlot) => void; reservedSlots?: ScheduleTimeSlot[]; })` (dòng 30).

Exports: `ScheduleAvailabilityPicker` (30).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 14
type Context = Omit<
  ScheduleAvailabilityPayload,
  "duration" | "startTime" | "endTime"
>;
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 66: `schoolApi.getScheduleAvailability({ ...context, duration, startTime, endTime, })`

### edutrack_fe/components/schedule/schedule-conflict-feedback.tsx

[edutrack_fe/components/schedule/schedule-conflict-feedback.tsx](../../edutrack_fe/components/schedule/schedule-conflict-feedback.tsx) — 94 dòng.

Dependencies: `lucide-react`, `react`, `@/lib/api/client`, `@/types/school`, `./schedule-planning.module.css`.

Functions: `useScheduleCheck()` (dòng 9); `ScheduleConflictFeedback({ result, error, }: { result?: ScheduleConflictResult \| null; error?: string; })` (dòng 51).

Exports: `useScheduleCheck` (9), `ScheduleConflictFeedback` (51).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 37: `request()`

### edutrack_fe/components/schedule/schedule-source-picker.tsx

[edutrack_fe/components/schedule/schedule-source-picker.tsx](../../edutrack_fe/components/schedule/schedule-source-picker.tsx) — 88 dòng.

Dependencies: `react`, `@/lib/api/school`, `@/types/school`, `./schedule-planning.module.css`.

Functions: `ScheduleSourcePicker({ classId, date, ignoreOverrideId, startTime, endTime, onChange, }: { classId: string; date: string; ignoreOverrideId?: string; startTime?: string; endTime?: string; onChange: (slot: ScheduleTimeSlot) => void; })` (dòng 8).

Exports: `ScheduleSourcePicker` (8).

### edutrack_fe/components/schedule/teacher-schedule-calendar.tsx

[edutrack_fe/components/schedule/teacher-schedule-calendar.tsx](../../edutrack_fe/components/schedule/teacher-schedule-calendar.tsx) — 394 dòng.

Dependencies: `lucide-react`, `react`, `@/components/classes/classroom-ui`, `@/lib/api/school`, `./schedule-conflict-feedback`, `@/types/school`, `./teacher-schedule-calendar.module.css`, `@/components/ui/notice-provider`, `./teacher-schedule-parts`.

Functions: `TeacherScheduleCalendar()` (dòng 54).

Exports: `TeacherScheduleCalendar` (54).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 76: `schoolApi.getTeacherWeekSchedule(selectedWeekStart)`
- Dòng 194: `schoolApi.checkTemporarySchedule(selectedEvent.classId, payload, getTemporaryScheduleIdFromEvent(selectedEvent) \|\| undefined)`
- Dòng 224: `schoolApi.updateTemporarySchedule(selectedEvent.classId, scheduleId, payload)`
- Dòng 231: `schoolApi.createTemporarySchedule(selectedEvent.classId, payload)`

### edutrack_fe/components/schedule/teacher-schedule-parts.tsx

[edutrack_fe/components/schedule/teacher-schedule-parts.tsx](../../edutrack_fe/components/schedule/teacher-schedule-parts.tsx) — 1131 dòng.

Dependencies: `next/link`, `@/lib/api/errors`, `lucide-react`, `react`, `react`, `@/components/classes/classroom-ui`, `@/components/classes/classroom-utils`, `./schedule-availability-picker`, `./schedule-source-picker`, `@/types/school`, `@/components/classes/classroom-manager.module.css`, `./teacher-schedule-calendar.module.css`.

Functions: `SummaryItem({ icon, label, value, }: { icon: ReactNode; label: string; value: string; })` (dòng 156); `ClassLegend({ classes }: { classes: TeacherScheduleClass[] })` (dòng 176); `WeekCalendar({ days, eventsByDateAndPeriod, onEventView, periods, }: { days: TeacherScheduleDay[]; eventsByDateAndPeriod: Map<string, TeacherScheduleEvent[]>; onEventView: (event: TeacherScheduleEvent) => void; periods: SchedulePeriod[]; })` (dòng 198); `DayHeader({ day }: { day: TeacherScheduleDay })` (dòng 268); `PeriodHeader({ period }: { period: SchedulePeriod })` (dòng 277); `CalendarCell({ day, events, onEventView, period, }: { day: TeacherScheduleDay; events: TeacherScheduleEvent[]; onEventView: (event: TeacherScheduleEvent) => void; period: SchedulePeriod; })` (dòng 291); `ScheduleEventCard({ event, onView, }: { event: TeacherScheduleEvent; onView: () => void; })` (dòng 327); `ScheduleEventModal({ feedback, event, form, isSaving, mode, onCancelAdjustment, onChange, onClose, onModeChange, onSave, }: { feedback: ReactNode; event: TeacherScheduleEvent; form: TemporaryScheduleForm; isSaving: boolean; mode: ScheduleOverrideAction \| ""; onCancelAdjustment: () => void; onChange: Dispatch<SetStateAction<TemporaryScheduleForm>>; onClose: () => void; onModeChange: (mode: ScheduleOverrideAction) => void; onSave: () => void; })` (dòng 383); `InfoBlock({ label, value }: { label: string; value: string })` (dòng 608); `DateField({ label, onChange, value, }: { label: string; onChange: (value: string) => void; value: string; })` (dòng 617); `TimeField({ label, onChange, value, }: { label: string; onChange: (value: string) => void; value: string; })` (dòng 642); `CalendarSkeleton()` (dòng 672); `EmptyScheduleState()` (dòng 722); `getEventStyle(colorIndex: number, colorHex?: string)` (dòng 738); `getEventIcon(type: TeacherScheduleEventType)` (dòng 751); `getEventLabel(event: TeacherScheduleEvent)` (dòng 771); `formatTimeRange(event: TeacherScheduleEvent)` (dòng 791); `getLessonContent(event: TeacherScheduleEvent)` (dòng 799); `buildTemporaryFormFromEvent(event: TeacherScheduleEvent, requestedAction: ScheduleOverrideAction): TemporaryScheduleForm` (dòng 805); `buildTemporaryPayload(form: TemporaryScheduleForm): CreateTemporarySchedulePayload \| string` (dòng 839); `getTemporaryScheduleIdFromEvent(event: TeacherScheduleEvent)` (dòng 914); `getCalendarCellKey(date: string, period: SessionPeriodValue)` (dòng 922); `compareEventsByStartTime(firstEvent: TeacherScheduleEvent, secondEvent: TeacherScheduleEvent)` (dòng 926); `getTimeOrderValue(time?: string)` (dòng 936); `getSessionPeriod(time?: string): { label: string; value: SessionPeriodValue; }` (dòng 946); `getSessionPeriodIcon(period: SessionPeriodValue)` (dòng 979); `getSkeletonDays(): TeacherScheduleDay[]` (dòng 995); `getDayLabel(dayOfWeek: number)` (dòng 1004); `formatDate(value: string)` (dòng 1012); `getCurrentWeekStartKey(): string` (dòng 1022); `getWeekStartKey(dateKey: string): string` (dòng 1035); `addDaysToDateKey(dateKey: string, days: number): string` (dòng 1047); `isToday(dateKey: string)` (dòng 1057); `parseVietnamDateKey(value: string)` (dòng 1061); `getVietnamDayOfWeek(date: Date)` (dòng 1084); `toVietnamDateKey(date: Date)` (dòng 1091); `addDays(date: Date, days: number)` (dòng 1100); `normalizeTimeInput(value: string)` (dòng 1104); `normalizeTimeOnBlur(value: string)` (dòng 1114); `getErrorMessage(error: unknown)` (dòng 1128).

Exports: `SessionPeriodValue` (105), `SchedulePeriod` (107), `calendarPeriods` (113), `unknownPeriod` (131), `TemporaryScheduleForm` (137), `initialTemporaryForm` (148), `SummaryItem` (156), `ClassLegend` (176), `WeekCalendar` (198), `ScheduleEventModal` (383), `CalendarSkeleton` (672), `EmptyScheduleState` (722), `buildTemporaryFormFromEvent` (805), `buildTemporaryPayload` (839), `getTemporaryScheduleIdFromEvent` (914), `getCalendarCellKey` (922), `compareEventsByStartTime` (926), `getSessionPeriod` (946), `formatDate` (1012), `getCurrentWeekStartKey` (1022), `getWeekStartKey` (1035), `addDaysToDateKey` (1047), `getErrorMessage` (1128).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 105
export type SessionPeriodValue = "morning" | "afternoon" | "evening" | "unknown";
// line 107
export type SchedulePeriod = {
  label: string;
  timeHint: string;
  value: SessionPeriodValue;
};
// line 137
export type TemporaryScheduleForm = {
  action: ScheduleOverrideAction;
  originalDate: string;
  originalStartTime?: string;
  originalEndTime?: string;
  newDate: string;
  startTime: string;
  endTime: string;
  reason: string;
};
```

### edutrack_fe/components/students/student-directory-parts.tsx

[edutrack_fe/components/students/student-directory-parts.tsx](../../edutrack_fe/components/students/student-directory-parts.tsx) — 472 dòng.

Dependencies: `lucide-react`, `react`, `@/types/school`, `@/components/classes/classroom-types`, `@/components/classes/classroom-ui`, `@/components/classes/classroom-utils`, `@/components/classes/classroom-manager.module.css`.

Functions: `BulkStudentActionMenu({ disabled, onSelectAction, selectedCount, }: { disabled: boolean; onSelectAction: (mode: DeleteStudentMode) => void; selectedCount: number; })` (dòng 32); `FilterSelect({ label, onChange, options, value, }: { label: string; onChange: (value: string) => void; options: Array<{ label: string; value: string }>; value: string; })` (dòng 119); `ImportStudentsModal({ file, isImporting, onClose, onConfirm, onDownloadTemplate, onFileChange, result, }: { file: File \| null; isImporting: boolean; onClose: () => void; onConfirm: () => void; onDownloadTemplate: () => void; onFileChange: (event: ChangeEvent<HTMLInputElement>) => void; result: StudentImportResult \| null; })` (dòng 197); `ImportMetric({ label, value }: { label: string; value: number })` (dòng 324); `StudentDirectoryIdentity({ student }: { student: Student })` (dòng 337); `buildStudentUpdatePayload(form: StudentFormState): UpdateStudentPayload` (dòng 353); `DeleteStudentModal({ isDeleting, mode, onChangeMode, onClose, onConfirm, student, }: { isDeleting: boolean; mode: DeleteStudentMode; onChangeMode: (mode: DeleteStudentMode) => void; onClose: () => void; onConfirm: () => void; student: Student; })` (dòng 376).

Exports: `BulkStudentActionMenu` (32), `FilterSelect` (119), `ImportStudentsModal` (197), `StudentDirectoryIdentity` (337), `buildStudentUpdatePayload` (353), `DeleteStudentModal` (376).

### edutrack_fe/components/students/student-directory.tsx

[edutrack_fe/components/students/student-directory.tsx](../../edutrack_fe/components/students/student-directory.tsx) — 1208 dòng.

Dependencies: `next/navigation`, `next/dynamic`, `lucide-react`, `react`, `react`, `@/lib/api/school`, `@/types/school`, `@/components/classes/classroom-types`, `@/components/ui/notice-provider`, `@/components/classes/classroom-utils`, `@/components/classes/classroom-ui`, `@/components/classes/use-deferred-student-avatar-upload`, `@/components/classes/classroom-manager.module.css`, `./use-student-directory-data`, `@/components/students/student-directory-parts`.

Functions: `StudentDirectory()` (dòng 106); `CompactMobileSelect({ ariaLabel, isOpen, onChange, onOpenChange, options, value, }: { ariaLabel: string; isOpen: boolean; onChange: (value: string) => void; onOpenChange: (isOpen: boolean) => void; options: Array<{ label: string; value: string }>; value: string; })` (dòng 1120).

Exports: `StudentDirectory` (106).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 213: `schoolApi.downloadStudentImportTemplate()`
- Dòng 266: `schoolApi.importStudents(importFile)`
- Dòng 388: `schoolApi.createStudent(payload)`
- Dòng 438: `schoolApi.updateStudent(editingStudent.id, payload)`
- Dòng 465: `schoolApi.deleteStudent(deletingStudent.id, deleteMode)`
- Dòng 492: `schoolApi.deleteStudents(selectedVisibleStudents.map((student) => student.id), bulkDeleteMode)`
- Dòng 521: `schoolApi.getStudentBillingOverview(student.id)`

### edutrack_fe/components/students/use-student-directory-data.ts

[edutrack_fe/components/students/use-student-directory-data.ts](../../edutrack_fe/components/students/use-student-directory-data.ts) — 153 dòng.

Dependencies: `react`, `@/lib/api/school`, `@/types/school`.

Functions: `useStudentDirectoryData({ gradeLevel, search, sortBy, sortOrder, status }: StudentListFilters, onError: (error: unknown) => void, onReset: () => void)` (dòng 17).

Exports: `useStudentDirectoryData` (17).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 9
type DirectoryState = {
  queryKey: string;
  students: Student[];
  hasMore: boolean;
  isLoading: boolean;
  isLoadingMore: boolean;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 47: `schoolApi.listStudents({ gradeLevel, search, sortBy, sortOrder, status, // One extra row determines whether another page exists without a count query. limit: String(PAGE_SIZE + 1), offset: String(offset))`

### edutrack_fe/components/ui/form-field.tsx

[edutrack_fe/components/ui/form-field.tsx](../../edutrack_fe/components/ui/form-field.tsx) — 81 dòng.

Dependencies: `react`.

Functions: `FormField({ label, error, id, className = "", leadingIcon, trailing, variant = "default", ...props }: FormFieldProps)` (dòng 11).

Exports: `FormField` (11).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  leadingIcon?: ReactNode;
  trailing?: ReactNode;
  variant?: "default" | "auth";
};
```

### edutrack_fe/components/ui/notice-provider.tsx

[edutrack_fe/components/ui/notice-provider.tsx](../../edutrack_fe/components/ui/notice-provider.tsx) — 163 dòng.

Dependencies: `react`, `@/components/classes/classroom-ui`, `@/components/classes/classroom-types`, `@/lib/api/errors`.

Functions: `NoticeProvider({ children }: { children: ReactNode })` (dòng 32); `useNotice()` (dòng 156).

Exports: `NoticeProvider` (32), `useNotice` (156).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 18
type PendingReceipt = {
  receiptNumber: string;
  startedAt: number;
};
// line 23
type NoticeContextType = {
  notice: Notice | null;
  setNotice: (notice: Notice | null) => void;
  unwatchReceipt: (receiptId: string) => void;
  watchReceipt: (receiptId: string, receiptNumber: string) => void;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 86: `schoolApi.getReceiptDetail(id)`

### edutrack_fe/components/ui/primary-button.tsx

[edutrack_fe/components/ui/primary-button.tsx](../../edutrack_fe/components/ui/primary-button.tsx) — 43 dòng.

Dependencies: `react`.

Functions: `PrimaryButton({ children, icon, iconPosition = "start", variant = "default", className = "", disabled, ...props }: PrimaryButtonProps)` (dòng 9).

Exports: `PrimaryButton` (9).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  variant?: "default" | "auth";
};
```

### edutrack_fe/components/ui/select-picker.tsx

[edutrack_fe/components/ui/select-picker.tsx](../../edutrack_fe/components/ui/select-picker.tsx) — 386 dòng.

Dependencies: `lucide-react`, `react`, `react-dom`.

Functions: `SelectPicker({ ariaLabel, disabled = false, leadingIcon, onChange, options, placeholder = "Chọn giá trị", searchable = false, searchEmptyText = "Không tìm thấy kết quả phù hợp.", searchPlaceholder = "Tìm kiếm...", value, variant = "form", }: { ariaLabel: string; disabled?: boolean; leadingIcon?: ReactNode; onChange: (value: string) => void; options: SelectPickerOption[]; placeholder?: string; searchable?: boolean; searchEmptyText?: string; searchPlaceholder?: string; value: string; variant?: "form" \| "toolbar"; })` (dòng 23); `normalizeSearchText(value: string)` (dòng 326); `getTriggerToneClass(tone?: SelectPickerOption["tone"])` (dòng 336); `getOptionToneClass(tone: SelectPickerOption["tone"], selected: boolean)` (dòng 352).

Exports: `SelectPickerOption` (14), `SelectPicker` (23).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 14
export type SelectPickerOption = {
  description?: string;
  icon?: ReactNode;
  label: string;
  searchText?: string;
  tone?: "default" | "success" | "warning" | "danger";
  value: string;
};
```

### edutrack_fe/hooks/use-push.ts

[edutrack_fe/hooks/use-push.ts](../../edutrack_fe/hooks/use-push.ts) — 229 dòng.

Dependencies: `react`, `@/lib/api/profile`, `@/types/user`, `@/components/ui/notice-provider`, `@/lib/push/browser`.

Functions: `usePushNotifications(userId?: string)` (dòng 12).

Exports: `usePushNotifications` (12).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 25: `profileApi.getPushStatus()`
- Dòng 72: `profileApi.subscribeToPush(subscription.toJSON())`
- Dòng 107: `profileApi.getPushStatus()`
- Dòng 114: `profileApi.unsubscribeFromPush(subscription.endpoint)`
- Dòng 121: `profileApi.subscribeToPush(subscription.toJSON())`
- Dòng 181: `profileApi.unsubscribeFromPush(subscription.endpoint)`
- Dòng 209: `profileApi.testPush(subscription.endpoint)`

### edutrack_fe/lib/api/auth.ts

[edutrack_fe/lib/api/auth.ts](../../edutrack_fe/lib/api/auth.ts) — 90 dòng.

Dependencies: `@/types/auth`, `@/types/user`, `./client`.

Exports: `authApi` (19).

Object API: **authApi**

- Dòng 20: `register(payload: RegisterPayload)`
- Dòng 27: `verifyOtp(payload: VerifyOtpPayload)`
- Dòng 34: `resendOtp(payload: ResendOtpPayload)`
- Dòng 41: `forgotPassword(payload: ForgotPasswordPayload)`
- Dòng 48: `resetPassword(payload: ResetPasswordPayload)`
- Dòng 55: `resendPasswordResetOtp(payload: ResendPasswordResetOtpPayload)`
- Dòng 65: `login(payload: LoginPayload)`
- Dòng 73: `refresh()`
- Dòng 77: `logout()`
- Dòng 84: `me(token: string)`

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 21: `apiRequest("/auth/register", { method: "POST", body: JSON.stringify(payload), })`
- Dòng 28: `apiRequest("/auth/verify-otp", { method: "POST", body: JSON.stringify(payload), })`
- Dòng 35: `apiRequest("/auth/resend-otp", { method: "POST", body: JSON.stringify(payload), })`
- Dòng 42: `apiRequest("/auth/forgot-password", { method: "POST", body: JSON.stringify(payload), })`
- Dòng 49: `apiRequest("/auth/reset-password", { method: "POST", body: JSON.stringify(payload), })`
- Dòng 56: `apiRequest("/auth/resend-password-reset-otp", { method: "POST", body: JSON.stringify(payload), })`
- Dòng 66: `apiRequest("/auth/login", { method: "POST", body: JSON.stringify(payload), skipAuthRefresh: true, })`
- Dòng 78: `apiRequest("/auth/logout", { method: "POST", skipAuthRefresh: true, })`
- Dòng 85: `apiRequest("/auth/me", { token, })`

### edutrack_fe/lib/api/client.ts

[edutrack_fe/lib/api/client.ts](../../edutrack_fe/lib/api/client.ts) — 374 dòng.

Dependencies: `@/types/auth`, `@/lib/auth/access-token`, `@/lib/auth/token-storage`, `./url`, `./errors`.

Functions: `withAuthSessionTimeout(work: (signal: AbortSignal) => Promise<T>, parentSignal?: AbortSignal \| null)` (dòng 36); `apiRequest(path: string, options: ApiRequestOptions = {})` (dòng 85); `apiBlobRequest(path: string, options: ApiRequestOptions = {}): Promise<ApiBlobResponse>` (dòng 100); `executeRequest(path: string, options: ApiRequestOptions)` (dòng 121); `refreshSession(observedAccessToken: string \| null)` (dòng 208); `coordinateRefresh(observedAccessToken: string \| null)` (dòng 220); `refreshOrReuseStoredSession(observedAccessToken: string \| null, signal: AbortSignal)` (dòng 243); `getStoredReplacementSession(observedAccessToken: string \| null)` (dòng 259); `getRefreshedAccessToken(session: AuthResponse, expectedUserId: string \| null)` (dòng 275); `performRefreshSession(observedAccessToken: string \| null, signal: AbortSignal)` (dòng 293); `refreshAuthSession()` (dòng 322); `createSessionExpiredError()` (dòng 332); `createSessionChangedError()` (dòng 344); `getFileNameFromContentDisposition(value: string \| null)` (dòng 357).

Exports: `ApiBlobResponse` (26), `apiRequest` (85), `apiBlobRequest` (100), `refreshAuthSession` (322).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 21
type ApiRequestOptions = RequestInit & {
  token?: string | null;
  skipAuthRefresh?: boolean;
};
// line 26
export type ApiBlobResponse = {
  blob: Blob;
  contentType?: string;
  fileName: string;
};
```

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 97: `request()`

### edutrack_fe/lib/api/errors.ts

[edutrack_fe/lib/api/errors.ts](../../edutrack_fe/lib/api/errors.ts) — 209 dòng.

**ApiError** (dòng 9)

| Member | Dòng | Hợp đồng / loại | Validation / metadata |
| --- | ---: | --- | --- |
| status | 10 | number |  |
| code | 11 | string (optional) |  |
| details | 12 | unknown |  |

Functions: `getStatusMessage(status: number)` (dòng 23); `containsChallenge(message: string)` (dòng 57); `getUserErrorMessage(error: unknown, fallback = DEFAULT_ERROR)` (dòng 63); `isJsonResponse(response: Response)` (dòng 101); `isChallengeResponse(response: Response)` (dòng 106); `isAuthenticationError(error: unknown)` (dòng 110); `fetchApiResponse(input: RequestInfo \| URL, init?: RequestInit)` (dòng 121); `readApiResponse(response: Response): Promise<unknown>` (dòng 134); `ensureApiResponse(response: Response)` (dòng 200).

Exports: `ApiError` (9), `getUserErrorMessage` (63), `isJsonResponse` (101), `isChallengeResponse` (106), `isAuthenticationError` (110), `fetchApiResponse` (121), `readApiResponse` (134), `ensureApiResponse` (200).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 126: `fetch(input, init)`

### edutrack_fe/lib/api/invoice-images.ts

[edutrack_fe/lib/api/invoice-images.ts](../../edutrack_fe/lib/api/invoice-images.ts) — 29 dòng.

Dependencies: `./client`, `@/lib/auth/token-storage`, `@/types/invoice-template`.

Exports: `invoiceImagesApi` (5).

Object API: **invoiceImagesApi**

- Dòng 6: `list(before?: string, signal?: AbortSignal)`
- Dòng 12: `upload(file: File, signal?: AbortSignal)`
- Dòng 22: `archive(id: string)`

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 7: `apiRequest('/invoice-images${before ? '?before=${encodeURIComponent(before)}' : ""}', { token: tokenStorage.getAccessToken(), signal })`
- Dòng 15: `apiRequest("/invoice-images", { method: "POST", token: tokenStorage.getAccessToken(), body, signal, })`
- Dòng 23: `apiRequest('/invoice-images/${id}', { method: "DELETE", token: tokenStorage.getAccessToken() })`

### edutrack_fe/lib/api/invoice-template.ts

[edutrack_fe/lib/api/invoice-template.ts](../../edutrack_fe/lib/api/invoice-template.ts) — 63 dòng.

Dependencies: `./client`, `@/lib/auth/token-storage`, `@/types/invoice-template`.

Exports: `invoiceTemplateApi` (10).

Object API: **invoiceTemplateApi**

- Dòng 11: `regions(signal?: AbortSignal)`
- Dòng 17: `preview(html: string, css: string, signal?: AbortSignal)`
- Dòng 25: `list(signal?: AbortSignal)`
- Dòng 31: `getDefault(signal?: AbortSignal)`
- Dòng 37: `save(template: InvoiceTemplate, payload: SaveInvoiceTemplate, mode: TemplateSaveMode)`
- Dòng 53: `remove(templateId: string)`

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 12: `apiRequest("/invoice-templates/regions", { token: tokenStorage.getAccessToken(), signal, })`
- Dòng 18: `apiRequest("/invoice-templates/preview", { method: "POST", token: tokenStorage.getAccessToken(), body: JSON.stringify({ html, css }), signal, })`
- Dòng 26: `apiRequest("/invoice-templates", { token: tokenStorage.getAccessToken(), signal, })`
- Dòng 32: `apiRequest("/invoice-templates/default", { token: tokenStorage.getAccessToken(), signal, })`
- Dòng 44: `apiRequest(create ? "/invoice-templates" : '/invoice-templates/${template.id}', { method: create ? "POST" : "PATCH", token: tokenStorage.getAccessToken(), body: JSON.stringify(payload), })`
- Dòng 54: `apiRequest('/invoice-templates/${templateId}', { method: "DELETE", token: tokenStorage.getAccessToken(), })`

### edutrack_fe/lib/api/profile.ts

[edutrack_fe/lib/api/profile.ts](../../edutrack_fe/lib/api/profile.ts) — 196 dòng.

Dependencies: `@/types/user`, `@/lib/auth/token-storage`, `@/lib/push/browser`, `@/types/user`, `./client`, `./errors`.

Functions: `getToken()` (dòng 19); `pushRequest(path: string, options: Parameters<typeof apiRequest>[1] = {})` (dòng 23); `refreshForBinaryRequest()` (dòng 37); `fetchPaymentQrBlob(token: string \| null)` (dòng 47).

Exports: `profileApi` (66).

Object API: **profileApi**

- Dòng 67: `getProfile()`
- Dòng 73: `getBanks()`
- Dòng 79: `updateProfile(payload: UpdateProfilePayload)`
- Dòng 87: `changePassword(payload: ChangePasswordPayload)`
- Dòng 95: `uploadTeacherAvatar(file: File)`
- Dòng 106: `uploadMedia(file: File)`
- Dòng 117: `getMediaHistory()`
- Dòng 123: `uploadPaymentQr(file: File, qrContent?: string, allowUnrecognized = false)`
- Dòng 140: `getPaymentQrBlob()`
- Dòng 160: `removePaymentQr()`
- Dòng 167: `subscribeToPush(subscription: unknown)`
- Dòng 176: `unsubscribeFromPush(endpoint: string)`
- Dòng 184: `getPushStatus()`
- Dòng 188: `testPush(endpoint: string)`

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 28: `apiRequest(path, { ...options, token: getToken(), signal: controller.signal })`
- Dòng 68: `apiRequest("/users/me", { token: getToken(), })`
- Dòng 74: `apiRequest("/users/banks", { token: getToken(), })`
- Dòng 80: `apiRequest("/users/me", { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 88: `apiRequest("/users/me/password", { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 99: `apiRequest("/users/me/avatar", { method: "POST", token: getToken(), body: formData, })`
- Dòng 110: `apiRequest("/users/me/media", { method: "POST", token: getToken(), body: formData, })`
- Dòng 118: `apiRequest("/users/me/media", { token: getToken(), })`
- Dòng 133: `apiRequest("/users/me/payment-qr", { method: "POST", token: getToken(), body: formData, })`
- Dòng 161: `apiRequest("/users/me/payment-qr", { method: "DELETE", token: getToken(), })`

### edutrack_fe/lib/api/school.ts

[edutrack_fe/lib/api/school.ts](../../edutrack_fe/lib/api/school.ts) — 778 dòng.

Dependencies: `@/lib/auth/token-storage`, `@/types/school`, `./client`.

Functions: `getToken()` (dòng 64); `buildQuery(params: Record<string, string \| string[] \| undefined>)` (dòng 68).

Exports: `schoolApi` (92).

Object API: **schoolApi**

- Dòng 93: `getDashboardOverview()`
- Dòng 99: `getDashboardRevenue(year: string, signal?: AbortSignal)`
- Dòng 106: `checkFixedSchedule(classId: string, payload: SaveFixedSchedulePayload)`
- Dòng 111: `checkTemporarySchedule(classId: string, payload: CreateTemporarySchedulePayload, ignoreOverrideId?: string)`
- Dòng 116: `getScheduleAvailability(payload: ScheduleAvailabilityPayload)`
- Dòng 121: `getScheduleSourceSlots(classId: string, date: string, ignoreOverrideId?: string)`
- Dòng 125: `listStudents(filters: StudentListFilters = {})`
- Dòng 131: `downloadStudentImportTemplate(): Promise<FileDownloadResponse>`
- Dòng 137: `importStudents(file: File)`
- Dòng 148: `listClasses(search?: string)`
- Dòng 162: `createClass(payload: CreateClassPayload)`
- Dòng 170: `updateClass(classId: string, payload: UpdateClassPayload)`
- Dòng 178: `deleteClass(classId: string)`
- Dòng 185: `uploadClassImage(file: File)`
- Dòng 196: `getClassDetail(classId: string)`
- Dòng 202: `getClassPriceHistory(classId: string)`
- Dòng 208: `deleteClassPriceVersion(classId: string, priceVersionId: string)`
- Dòng 215: `getClassSchedules(classId: string)`
- Dòng 221: `saveFixedSchedule(classId: string, payload: SaveFixedSchedulePayload)`
- Dòng 229: `previewSuspendFixedSchedule(classId: string, payload: SuspendFixedSchedulePayload)`
- Dòng 240: `suspendFixedSchedule(classId: string, payload: SuspendFixedSchedulePayload)`
- Dòng 248: `resumeFixedSchedule(classId: string, payload: ResumeFixedSchedulePayload)`
- Dòng 256: `createTemporarySchedule(classId: string, payload: CreateTemporarySchedulePayload)`
- Dòng 270: `updateTemporarySchedule(classId: string, scheduleId: string, payload: UpdateTemporarySchedulePayload)`
- Dòng 285: `revokeTemporarySchedule(classId: string, scheduleId: string)`
- Dòng 295: `saveClassSessionContent(classId: string, payload: SaveClassSessionContentPayload)`
- Dòng 309: `searchStudents(search: string)`
- Dòng 315: `createStudent(payload: CreateStudentPayload)`
- Dòng 323: `updateStudent(studentId: string, payload: UpdateStudentPayload)`
- Dòng 331: `deleteStudent(studentId: string, mode: DeleteStudentMode)`
- Dòng 343: `deleteStudents(studentIds: string[], mode: DeleteStudentMode)`
- Dòng 351: `uploadStudentAvatar(file: File)`
- Dòng 362: `enrollExistingStudent(classId: string, studentId: string)`
- Dòng 370: `enrollExistingStudents(classId: string, studentIds: string[])`
- Dòng 381: `createStudentAndEnroll(classId: string, payload: CreateStudentPayload)`
- Dòng 392: `removeStudentFromClass(classId: string, studentId: string)`
- Dòng 402: `removeStudentsFromClass(classId: string, studentIds: string[])`
- Dòng 413: `updateStudentEnrollmentStatus(classId: string, studentId: string, payload: UpdateEnrollmentStatusPayload)`
- Dòng 421: `hardDeleteStudentFromClass(classId: string, studentId: string)`
- Dòng 428: `getTeacherWeekSchedule(weekStart?: string)`
- Dòng 445: `getAttendance(classId: string, date: string, startTime: string, endTime: string)`
- Dòng 465: `getAttendanceOverview(classId: string)`
- Dòng 472: `takeAttendance(classId: string, payload: TakeAttendancePayload)`
- Dòng 480: `getAttendanceSheet(classId: string)`
- Dòng 487: `takeAttendanceBatch(classId: string, payload: TakeAttendanceBatchPayload)`
- Dòng 496: `getExamSheet(classId: string)`
- Dòng 503: `createExam(classId: string, payload: CreateExamPayload)`
- Dòng 511: `updateExam(classId: string, examId: string, payload: UpdateExamPayload)`
- Dòng 519: `deleteExam(classId: string, examId: string)`
- Dòng 526: `uploadExamFile(classId: string, file: File)`
- Dòng 537: `uploadExamEvidenceImage(classId: string, file: File)`
- Dòng 548: `takeExamScoresBatch(classId: string, payload: TakeExamScoresBatchPayload)`
- Dòng 556: `getBillingOverview(classId: string, filters: { fromDate?: string; toDate?: string } = {})`
- Dòng 568: `getBillingCandidates(classId: string, studentId: string, filters: { fromDate?: string; toDate?: string } = {})`
- Dòng 581: `getStudentBillingOverview(studentId: string, filters: { classIds?: string[]; fromDate?: string; toDate?: string } = {})`
- Dòng 593: `getStudentBillingCandidates(studentId: string, filters: { classIds?: string[]; fromDate?: string; toDate?: string } = {})`
- Dòng 605: `previewReceipt(classId: string, studentId: string, payload: IssueReceiptPayload)`
- Dòng 620: `issueReceipt(classId: string, studentId: string, payload: IssueReceiptPayload)`
- Dòng 631: `previewStudentReceipt(studentId: string, payload: IssueReceiptPayload)`
- Dòng 642: `issueStudentReceipt(studentId: string, payload: IssueReceiptPayload)`
- Dòng 650: `listReceipts(filters: { classId?: string; studentId?: string; paymentStatus?: PaymentStatus; fromDate?: string; toDate?: string; } = {})`
- Dòng 669: `getReceiptDownload(receiptId: string, signal?: AbortSignal): Promise<ReceiptDownloadResponse>`
- Dòng 692: `getReceiptDetail(receiptId: string)`
- Dòng 699: `downloadReceipts(payload: ReceiptBulkDownloadPayload): Promise<ReceiptDownloadResponse>`
- Dòng 707: `retryReceiptPdf(receiptId: string)`
- Dòng 714: `updateReceiptPayment(receiptId: string, payload: UpdateReceiptPaymentPayload)`
- Dòng 725: `cancelReceipt(receiptId: string)`
- Dòng 732: `uploadReceiptPaymentProof(receiptId: string, file: File)`
- Dòng 748: `createAiScheduleSession()`
- Dòng 755: `sendAiScheduleMessage(sessionId: string, message: string)`
- Dòng 763: `listAiScheduleSessions()`
- Dòng 769: `getAiScheduleSession(sessionId: string)`

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 94: `apiRequest("/dashboard/overview", { token: getToken(), })`
- Dòng 100: `apiRequest('/dashboard/revenue${buildQuery({ year })}', { token: getToken(), signal })`
- Dòng 107: `apiRequest("/schedules/conflicts/check-fixed", { method: "POST", token: getToken(), body: JSON.stringify({ ...payload, classId }), })`
- Dòng 112: `apiRequest("/schedules/conflicts/check-temporary", { method: "POST", token: getToken(), body: JSON.stringify({ ...payload, classId, ignoreOverrideId }), })`
- Dòng 117: `apiRequest("/schedules/availability", { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 122: `apiRequest('/schedules/source-slots${buildQuery({ classId, date, ignoreOverrideId })}', { token: getToken() })`
- Dòng 126: `apiRequest('/students${buildQuery(filters)}', { token: getToken(), })`
- Dòng 141: `apiRequest("/students/import", { method: "POST", token: getToken(), body: formData, })`
- Dòng 157: `apiRequest('/classes${queryString ? '?${queryString}' : ""}', { token: getToken(), })`
- Dòng 163: `apiRequest("/classes", { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 171: `apiRequest('/classes/${classId}', { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 179: `apiRequest('/classes/${classId}', { method: "DELETE", token: getToken(), })`
- Dòng 189: `apiRequest("/classes/image", { method: "POST", token: getToken(), body: formData, })`
- Dòng 197: `apiRequest('/classes/${classId}', { token: getToken(), })`
- Dòng 203: `apiRequest('/classes/${classId}/price-history', { token: getToken(), })`
- Dòng 209: `apiRequest('/classes/${classId}/price-history/${priceVersionId}', { method: "DELETE", token: getToken() })`
- Dòng 216: `apiRequest('/classes/${classId}/schedules', { token: getToken(), })`
- Dòng 222: `apiRequest('/classes/${classId}/schedules/fixed', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 230: `apiRequest('/classes/${classId}/schedules/fixed/suspend-preview', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 241: `apiRequest('/classes/${classId}/schedules/fixed/suspend', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 249: `apiRequest('/classes/${classId}/schedules/fixed/resume', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 260: `apiRequest('/classes/${classId}/schedules/temporary', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 275: `apiRequest('/classes/${classId}/schedules/temporary/${scheduleId}', { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 286: `apiRequest('/classes/${classId}/schedules/temporary/${scheduleId}', { method: "DELETE", token: getToken(), })`
- Dòng 299: `apiRequest('/classes/${classId}/schedules/session-content', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 310: `apiRequest('/students${buildQuery({ limit: "12", search })}', { token: getToken(), })`
- Dòng 316: `apiRequest("/students", { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 324: `apiRequest('/students/${studentId}', { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 334: `apiRequest('/students/${studentId}?${params.toString()}', { method: "DELETE", token: getToken(), })`
- Dòng 344: `apiRequest("/students/bulk-delete", { method: "POST", token: getToken(), body: JSON.stringify({ mode, studentIds }), })`
- Dòng 355: `apiRequest("/students/avatar", { method: "POST", token: getToken(), body: formData, })`
- Dòng 363: `apiRequest('/classes/${classId}/students', { method: "POST", token: getToken(), body: JSON.stringify({ studentId }), })`
- Dòng 371: `apiRequest('/classes/${classId}/students/bulk', { method: "POST", token: getToken(), body: JSON.stringify({ studentIds }), })`
- Dòng 382: `apiRequest('/classes/${classId}/students/new', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 393: `apiRequest('/classes/${classId}/students/${studentId}', { method: "DELETE", token: getToken(), })`
- Dòng 403: `apiRequest('/classes/${classId}/students/bulk-remove', { method: "POST", token: getToken(), body: JSON.stringify({ studentIds }), })`
- Dòng 414: `apiRequest('/classes/${classId}/students/${studentId}/status', { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 422: `apiRequest('/classes/${classId}/students/${studentId}/hard', { method: "DELETE", token: getToken(), })`
- Dòng 437: `apiRequest('/schedules/week${queryString ? '?${queryString}' : ""}', { token: getToken(), })`
- Dòng 457: `apiRequest('/classes/${classId}/attendance?${params.toString()}', { token: getToken(), })`
- Dòng 466: `apiRequest('/classes/${classId}/attendance-overview', { method: "GET", token: getToken(), })`
- Dòng 473: `apiRequest('/classes/${classId}/attendance', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 481: `apiRequest('/classes/${classId}/attendance-sheet', { method: "GET", token: getToken(), })`
- Dòng 488: `apiRequest('/classes/${classId}/attendance-batch', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 497: `apiRequest('/classes/${classId}/exam-sheet', { method: "GET", token: getToken(), })`
- Dòng 504: `apiRequest('/classes/${classId}/exams', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 512: `apiRequest('/classes/${classId}/exams/${examId}', { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 520: `apiRequest('/classes/${classId}/exams/${examId}', { method: "DELETE", token: getToken(), })`
- Dòng 530: `apiRequest('/classes/${classId}/exams/file', { method: "POST", token: getToken(), body: formData, })`
- Dòng 541: `apiRequest('/classes/${classId}/exam-scores/evidence', { method: "POST", token: getToken(), body: formData, })`
- Dòng 549: `apiRequest('/classes/${classId}/exam-scores', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 560: `apiRequest('/classes/${classId}/billing/overview${buildQuery(filters)}', { token: getToken(), })`
- Dòng 573: `apiRequest('/classes/${classId}/students/${studentId}/billing-candidates${buildQuery(filters)}', { token: getToken(), })`
- Dòng 585: `apiRequest('/students/${studentId}/billing/overview${buildQuery(filters)}', { token: getToken(), })`
- Dòng 597: `apiRequest('/students/${studentId}/billing-candidates${buildQuery(filters)}', { token: getToken(), })`
- Dòng 610: `apiRequest('/classes/${classId}/students/${studentId}/receipts/preview', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 621: `apiRequest('/classes/${classId}/students/${studentId}/receipts', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 632: `apiRequest('/students/${studentId}/receipts/preview', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 643: `apiRequest('/students/${studentId}/receipts', { method: "POST", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 659: `apiRequest('/receipts${buildQuery(filters)}', { token: getToken(), })`
- Dòng 693: `apiRequest('/receipts/${receiptId}', { cache: "no-store", token: getToken(), })`
- Dòng 708: `apiRequest('/receipts/${receiptId}/render-pdf', { method: "POST", token: getToken(), })`
- Dòng 718: `apiRequest('/receipts/${receiptId}/payment', { method: "PATCH", token: getToken(), body: JSON.stringify(payload), })`
- Dòng 726: `apiRequest('/receipts/${receiptId}', { method: "DELETE", token: getToken(), })`
- Dòng 736: `apiRequest('/receipts/${receiptId}/payment-proof', { method: "POST", token: getToken(), body: formData, })`
- Dòng 749: `apiRequest("/ai/schedule-suggest", { method: "POST", token: getToken(), })`
- Dòng 756: `apiRequest("/ai/schedule-suggest/chat", { method: "POST", token: getToken(), body: JSON.stringify({ sessionId, message }), })`
- Dòng 764: `apiRequest("/ai/schedule-suggest/sessions", { token: getToken(), })`
- Dòng 770: `apiRequest('/ai/schedule-suggest/sessions/${sessionId}', { token: getToken(), })`

### edutrack_fe/lib/api/url.ts

[edutrack_fe/lib/api/url.ts](../../edutrack_fe/lib/api/url.ts) — 15 dòng.

Exports: `getApiBaseUrl` (1), `getApiRequestUrl` (11).

### edutrack_fe/lib/auth/access-token.ts

[edutrack_fe/lib/auth/access-token.ts](../../edutrack_fe/lib/auth/access-token.ts) — 55 dòng.

Functions: `getAccessTokenPayload(token: string)` (dòng 6); `getAccessTokenExpiresAt(token: string)` (dòng 25); `getAccessTokenSubject(token: string \| null \| undefined)` (dòng 33); `isAccessTokenExpired(token: string, now = Date.now())` (dòng 43); `shouldRefreshAccessToken(token: string \| null \| undefined, now = Date.now())` (dòng 49).

Exports: `getAccessTokenExpiresAt` (25), `getAccessTokenSubject` (33), `isAccessTokenExpired` (43), `shouldRefreshAccessToken` (49).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
type JwtPayload = {
  exp?: unknown;
  sub?: unknown;
};
```

### edutrack_fe/lib/auth/token-storage.ts

[edutrack_fe/lib/auth/token-storage.ts](../../edutrack_fe/lib/auth/token-storage.ts) — 181 dòng.

Dependencies: `@/types/user`.

Functions: `removeSession()` (dòng 19).

Exports: `AUTH_ACCESS_TOKEN_STORAGE_KEY` (3), `AUTH_USER_STORAGE_KEY` (4), `AUTH_SESSION_EXPIRED_EVENT` (8), `AUTH_SESSION_CHANGED_EVENT` (9), `PendingOtpState` (11), `tokenStorage` (24).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 11
export type PendingOtpState = {
  email: string;
  otpExpiresAt?: string;
  otpResendAvailableAt?: string;
};
```

Object API: **tokenStorage**

- Dòng 25: `getAccessToken()`
- Dòng 33: `getUser()`
- Dòng 52: `setSession(accessToken: string, user: User)`
- Dòng 63: `clearSession()`
- Dòng 71: `expireSession(expectedAccessToken?: string \| null)`
- Dòng 93: `notifySessionChanged()`
- Dòng 101: `setPendingEmail(email: string, otpState?: Omit<PendingOtpState, "email">)`
- Dòng 118: `getPendingEmail()`
- Dòng 126: `getPendingOtp(email?: string)`
- Dòng 150: `setSavedCredentials(email: string, password?: string)`
- Dòng 165: `getSavedCredentials()`

### edutrack_fe/lib/files/open-pdf-in-new-tab.ts

[edutrack_fe/lib/files/open-pdf-in-new-tab.ts](../../edutrack_fe/lib/files/open-pdf-in-new-tab.ts) — 105 dòng.

Dependencies: `@/lib/api/errors`.

Functions: `openPdfInNewTab(loadPdf: (signal: AbortSignal) => Promise<PdfBlobResponse>)` (dòng 7); `showPdfStatus(viewer: Window, title: string, message: string, retry?: () => void)` (dòng 81).

Exports: `openPdfInNewTab` (7).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
type PdfBlobResponse = {
  blob: Blob;
};
```

### edutrack_fe/lib/push/browser.ts

[edutrack_fe/lib/push/browser.ts](../../edutrack_fe/lib/push/browser.ts) — 56 dòng.

Dependencies: `@/types/user`.

Functions: `getPushDeviceType(): PushDeviceType` (dòng 5); `supportsPush()` (dòng 14); `pushSupportMessage()` (dòng 19); `decodePublicKey(value: string)` (dòng 24); `subscriptionMatchesKey(subscription: PushSubscription, key: Uint8Array)` (dòng 32); `readyPushRegistration()` (dòng 39).

Exports: `getPushDeviceType` (5), `supportsPush` (14), `pushSupportMessage` (19), `decodePublicKey` (24), `subscriptionMatchesKey` (32), `readyPushRegistration` (39).

### edutrack_fe/next.config.ts

[edutrack_fe/next.config.ts](../../edutrack_fe/next.config.ts) — 45 dòng.

Dependencies: `next`.

Functions: `normalizeApiUrl(value: string)` (dòng 3).

Object API: **nextConfig**

- Dòng 21: `headers()`
- Dòng 34: `rewrites()`

### edutrack_fe/public/sw.js

[edutrack_fe/public/sw.js](../../edutrack_fe/public/sw.js) — 191 dòng.

Functions: `notificationUrl(value)` (dòng 129).

API calls (trích tham số tĩnh, tối đa 180 ký tự/tham số):

- Dòng 61: `fetch(request)`
- Dòng 89: `fetch(request)`
- Dòng 97: `fetch(request)`
- Dòng 111: `fetch(request)`

### edutrack_fe/tests/access-token.test.mjs

[edutrack_fe/tests/access-token.test.mjs](../../edutrack_fe/tests/access-token.test.mjs) — 100 dòng.

Dependencies: `node:assert/strict`, `node:test`, `../lib/auth/access-token.ts`, `../lib/auth/token-storage.ts`.

Functions: `createToken(payload)` (dòng 15).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 23: reads the access-token identity and expiry from a base64url JWT payload
- Dòng 31: refreshes before a protected request when its token is missing or expired
- Dòng 42: leaves opaque or malformed tokens to the reactive 401 retry
- Dòng 48: does not erase a session replaced by another tab during refresh

### edutrack_fe/tests/api-error-messages.spec.ts

[edutrack_fe/tests/api-error-messages.spec.ts](../../edutrack_fe/tests/api-error-messages.spec.ts) — 104 dòng.

Dependencies: `@playwright/test`.

Functions: `seedSession(page: Page, accessToken = validToken)` (dòng 27).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 63: a challenge during refresh preserves the session and can recover
- Dòng 89: login translates a network failure and keeps business validation readable

### edutrack_fe/tests/api-errors.test.mjs

[edutrack_fe/tests/api-errors.test.mjs](../../edutrack_fe/tests/api-errors.test.mjs) — 188 dòng.

Dependencies: `node:assert/strict`, `node:test`, `../lib/api/errors.ts`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 15: Cloudflare pages become actionable messages at 403, 503 and even 200
- Dòng 32: challenge headers and HTML inside JSON errors are recognized without expiring sessions
- Dòng 45: gateway HTML, raw codes and server internals are never used as the message
- Dòng 64: meaningful Vietnamese business messages and machine-readable codes are retained
- Dòng 78: untranslated validation and HTTP errors become Vietnamese instructions
- Dòng 105: malformed or unexpected successful responses fail before reaching the UI
- Dòng 119: JSON, problem+json and no-content responses keep their normal behavior
- Dòng 131: real JSON authentication rejections stay distinct from upstream HTML errors
- Dòng 144: binary downloads reject HTML but leave valid file bodies unread
- Dòng 155: fetch failures get a connection message and retain diagnostic details
- Dòng 166: explicit cancellation propagates instead of becoming a network failure
- Dòng 173: shared UI formatting hides raw HTML, JSON, browser errors and internal codes

### edutrack_fe/tests/attendance-reset.spec.ts

[edutrack_fe/tests/attendance-reset.spec.ts](../../edutrack_fe/tests/attendance-reset.spec.ts) — 254 dòng.

Dependencies: `@playwright/test`, `../types/school`.

Functions: `setup(page: Page, billed = false)` (dòng 50).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 241: billed attendance remains locked

### edutrack_fe/tests/class-color-suggestions.test.mjs

[edutrack_fe/tests/class-color-suggestions.test.mjs](../../edutrack_fe/tests/class-color-suggestions.test.mjs) — 74 dòng.

Dependencies: `node:assert/strict`, `node:test`, `../components/classes/classroom-utils.ts`.

Functions: `getHslLightness(color)` (dòng 65).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 8: class color suggestions return three distinct choices
- Dòng 18: class color suggestions avoid exact colors already in use
- Dòng 27: class color suggestions adapt to colors from other classes
- Dòng 34: class color suggestions can produce alternative sets
- Dòng 41: generated recommendation sets stay medium-light
- Dòng 51: the recommendation palette does not contain overly dark colors
- Dòng 57: the recommendation palette includes a medium-light brown

### edutrack_fe/tests/dashboard-actions.spec.ts

[edutrack_fe/tests/dashboard-actions.spec.ts](../../edutrack_fe/tests/dashboard-actions.spec.ts) — 348 dòng.

Dependencies: `@playwright/test`.

Functions: `setup(page: Page)` (dòng 13).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 166: charts filter by historic year or all years, retry failures, and reuse the overview for the current year
- Dòng 208: late chart results do not replace the newly selected year
- Dòng 323: a failed payment keeps the invoice pending and allows retrying

### edutrack_fe/tests/invoice-designer.spec.ts

[edutrack_fe/tests/invoice-designer.spec.ts](../../edutrack_fe/tests/invoice-designer.spec.ts) — 1083 dòng.

Dependencies: `@playwright/test`, `node:fs`, `node:child_process`, `node:path`, `../../edutrack_be/src/modules/invoice-template/constants/system-invoice-v2`, `../../edutrack_be/src/modules/invoice-template/constants/invoice-regions`.

Functions: `renderReceiptReference(template?: { html: string; css: string })` (dòng 47); `mockApi(page: Page, options: { failSave?: boolean; failLoad?: boolean; template?: Template; versions?: Template[]; failUpload?: boolean; realPreview?: boolean; } = {})` (dòng 95); `saveTemplate(page: Page, mode: "new" \| "overwrite" = "new")` (dòng 233); `openDesigner(page: Page)` (dòng 246).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 42
type Template = Omit<typeof system, "editorData"> & {
  editorData: Record<string, unknown>;
  createdAt?: string;
};
```

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 256: canvas-only scrolling, Ctrl-wheel zoom and collapsible panels keep the page fixed
- Dòng 337: latest version opens by default; save-new preserves old versions and overwrite targets the selected version
- Dòng 427: A4 editor preserves styles, edits and project JSON through create, reload and update
- Dòng 524: load/save failures can be retried without losing the draft
- Dòng 557: pointer drag, resize, text editing and zoom operate on the A4 canvas
- Dòng 641: resizing images and frames at zoom keeps their position
- Dòng 699: project scripts, unsafe attributes, frame heads and base64 images cannot run on load
- Dòng 758: mobile canvas remains visible and controls fit the viewport
- Dòng 795: receipt V2 layout uses locked dynamic regions and survives save/reload
- Dòng 893: designer preview preserves the hardcoded receipt layout after serialization
- Dòng 978: image import previews locally, retries upload, stores image reference and can archive without removing canvas image
- Dòng 1042: mobile region palette and image upload dialog fit without scrolling the page

### edutrack_fe/tests/page-loading.spec.ts

[edutrack_fe/tests/page-loading.spec.ts](../../edutrack_fe/tests/page-loading.spec.ts) — 137 dòng.

Dependencies: `@playwright/test`.

Functions: `setup(page: Page)` (dòng 20).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 66: the directory loads 50 students at a time, retries pages and continues past 200
- Dòng 103: a late previous page cannot overwrite a new directory search

### edutrack_fe/tests/push-notifications.spec.ts

[edutrack_fe/tests/push-notifications.spec.ts](../../edutrack_fe/tests/push-notifications.spec.ts) — 258 dòng.

Dependencies: `node:crypto`, `@playwright/test`, `../types/user`.

Functions: `setup(page: Page, options: { expanded?: boolean; subscribed?: boolean; permission?: "granted" \| "denied" \| "default"; unsupported?: boolean; configured?: boolean; saveFails?: boolean; testFails?: boolean; rotated?: boolean; registrationFails?: boolean; devices?: PushDevice[] } = {})` (dòng 20).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 87: reconciles a browser subscription with the current account and tests this device
- Dòng 97: asks for notification permission on the first app open and enables the device
- Dòng 107: failed provider delivery never reports success and disables expired subscription
- Dòng 114: server configuration failure is visible instead of claiming push is enabled
- Dòng 120: new subscription is rolled back if saving to the backend fails
- Dòng 130: VAPID rotation requires re-enabling and replaces the old browser subscription
- Dòng 140: denied permission gives actionable guidance without requesting repeatedly
- Dòng 146: unsupported browser still shows guidance and can log out
- Dòng 155: service worker registration failure is reported without leaving an endless spinner
- Dòng 161: attendance notification deep link selects the attendance tab
- Dòng 172: shows device cards with this browser first and safe legacy fallback
- Dòng 206: device cards fit a phone and remain visible when this device is not subscribed
- Dòng 230: enabling and disabling this device updates the cards and empty state
- Dòng 250: unsupported browsers can still inspect and refresh account devices

### edutrack_fe/tests/push-worker.test.mjs

[edutrack_fe/tests/push-worker.test.mjs](../../edutrack_fe/tests/push-worker.test.mjs) — 111 dòng.

Dependencies: `node:assert/strict`, `node:fs`, `node:test`, `node:vm`.

Functions: `harness(overrides = {})` (dòng 8).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 44: failed optional precache downloads do not prevent push worker activation
- Dòng 50: storage unavailable still allows push worker activation
- Dòng 56: activation removes only obsolete EduTrack caches
- Dòng 62: push displays title, body, deduplication tag and corrected attendance link
- Dòng 71: null and plain-text payloads still display a notification
- Dòng 79: notification targets stay on the application origin
- Dòng 85: click focuses exact existing attendance tab
- Dòng 93: click navigates another tab and waits for focus
- Dòng 100: closed tab during navigation opens a new application window
- Dòng 106: notification without stored data opens dashboard

### edutrack_fe/tests/receipt-pdf-viewer.spec.ts

[edutrack_fe/tests/receipt-pdf-viewer.spec.ts](../../edutrack_fe/tests/receipt-pdf-viewer.spec.ts) — 170 dòng.

Dependencies: `@playwright/test`.

Functions: `makePdf()` (dòng 13); `setup(page: Page, onPdf: (route: Route) => void \| Promise<void>)` (dòng 39); `openPdf(page: Page)` (dòng 100).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 108: an issued PDF shows loading content immediately instead of a blank tab
- Dòng 124: an HTML download shows a readable error and can retry in the same tab
- Dòng 146: a stalled PDF is cancellable, shows a timeout error and can retry

### edutrack_fe/tests/receipt-template-selection.spec.ts

[edutrack_fe/tests/receipt-template-selection.spec.ts](../../edutrack_fe/tests/receipt-template-selection.spec.ts) — 261 dòng.

Dependencies: `@playwright/test`.

Functions: `setup(page: Page, merged = false, failure = { active: false })` (dòng 58); `chooseTemplate(page: Page, picker: ReturnType<Page["getByRole"]>, name: string)` (dòng 185).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 231: blocks issuance on template load errors, retries and fits mobile

### edutrack_fe/tests/schedule-history.spec.ts

[edutrack_fe/tests/schedule-history.spec.ts](../../edutrack_fe/tests/schedule-history.spec.ts) — 116 dòng.

Dependencies: `@playwright/test`.

Functions: `setup(page: Page)` (dòng 16).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 83: history can retry failures and reload fresh empty data
- Dòng 102: old unsaved attendance is editable with a real button while billed history stays locked

### edutrack_fe/tests/schedule-resume.spec.ts

[edutrack_fe/tests/schedule-resume.spec.ts](../../edutrack_fe/tests/schedule-resume.spec.ts) — 130 dòng.

Dependencies: `@playwright/test`, `../types/school`.

Functions: `setup(page: Page, { blockOld = false, rejectWrite = false } = {})` (dòng 8); `editSlots(page: Page)` (dòng 54); `confirmEditedResume(page: Page)` (dòng 64).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 70: keeps the previous schedule when the teacher selects no changes
- Dòng 98: cancelling the editor keeps the schedule suspended and resets the next choice
- Dòng 109: a conflicting old schedule enters the resume editor and saves through the resume endpoint
- Dòng 120: a conflict detected while writing leaves the editor open and the schedule suspended

### edutrack_fe/tests/session-persistence.spec.ts

[edutrack_fe/tests/session-persistence.spec.ts](../../edutrack_fe/tests/session-persistence.spec.ts) — 657 dòng.

Dependencies: `@playwright/test`.

Functions: `seedSession(page: Page, accessToken = "stored-access-token")` (dòng 55); `fulfillDashboard(route: Route)` (dòng 65).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 69: a valid matching cached session opens without waiting for auth requests
- Dòng 96: an expired cached session opens the shell while one shared refresh unlocks data
- Dòng 137: a cached profile for another token identity is not shown while validating
- Dòng 161: a stalled refresh times out and can be retried without losing the stored token
- Dòng 200: a stalled profile request falls back to the stored user without signing out
- Dòng 225: a held refresh lock times out without bypassing it and can recover
- Dòng 275: a late refresh body cannot overwrite the recovered session
- Dòng 361: an expired refresh session clears old credentials and returns to login
- Dòng 391: reopening the installed app restores the stored session from the root URL
- Dòng 439: an expired access token uses one same-origin refresh and persists the rotated token
- Dòng 493: a temporary backend failure does not erase a locally stored session
- Dòng 529: a device without a session is sent to login
- Dòng 545: the login route shows the form immediately without an access token
- Dòng 603: the dashboard route still restores a valid refresh-cookie session

### edutrack_fe/tests/session-routing.test.mjs

[edutrack_fe/tests/session-routing.test.mjs](../../edutrack_fe/tests/session-routing.test.mjs) — 60 dòng.

Dependencies: `node:assert/strict`, `node:fs/promises`, `node:test`, `../lib/api/url.ts`.

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 7: routes auth through the same-origin proxy and keeps other API calls direct
- Dòng 28: Next proxies only auth endpoints to the backend API
- Dòng 53: the installed PWA opens the protected session-restoring route

### edutrack_fe/tests/temporary-schedule-content.spec.ts

[edutrack_fe/tests/temporary-schedule-content.spec.ts](../../edutrack_fe/tests/temporary-schedule-content.spec.ts) — 104 dòng.

Dependencies: `@playwright/test`, `../types/school`.

Functions: `setup(page: Page, rejectWrite = false)` (dòng 7); `confirmCreation(page: Page)` (dòng 53).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 80: allows an empty lesson and hides content fields for cancellation
- Dòng 95: keeps entered content when creation fails and resets it when the teacher cancels

### edutrack_fe/tests/tuition-price-delete.spec.ts

[edutrack_fe/tests/tuition-price-delete.spec.ts](../../edutrack_fe/tests/tuition-price-delete.spec.ts) — 228 dòng.

Dependencies: `@playwright/test`.

Functions: `setup(page: Page, failure = { active: false })` (dòng 17); `openHistory(page: Page)` (dòng 101).

Test labels (khai báo, không phải kết quả thực thi):

- Dòng 202: keeps the price after a failed deletion and allows retrying

### edutrack_fe/types/auth.ts

[edutrack_fe/types/auth.ts](../../edutrack_fe/types/auth.ts) — 70 dòng.

Dependencies: `./user`.

Exports: `RegisterPayload` (3), `LoginPayload` (9), `VerifyOtpPayload` (14), `ForgotPasswordPayload` (19), `ResetPasswordPayload` (24), `ResendOtpPayload` (29), `ResendPasswordResetOtpPayload` (33), `AuthResponse` (37), `RegisterResponse` (42), `ResendOtpResponse` (49), `ForgotPasswordResponse` (56), `ResetPasswordResponse` (63), `LogoutResponse` (67).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 3
export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};
// line 9
export type LoginPayload = {
  email: string;
  password: string;
};
// line 14
export type VerifyOtpPayload = {
  email: string;
  otp: string;
};
// line 19
export type ForgotPasswordPayload = {
  email: string;
  newPassword: string;
};
// line 24
export type ResetPasswordPayload = {
  email: string;
  otp: string;
};
// line 29
export type ResendOtpPayload = {
  email: string;
};
// line 33
export type ResendPasswordResetOtpPayload = {
  email: string;
};
// line 37
export type AuthResponse = {
  accessToken: string;
  user: User;
};
// line 42
export type RegisterResponse = {
  message: string;
  email: string;
  otpExpiresAt: string;
  otpResendAvailableAt: string;
};
// line 49
export type ResendOtpResponse = {
  message: string;
  email?: string;
  otpExpiresAt?: string;
  otpResendAvailableAt?: string;
};
// line 56
export type ForgotPasswordResponse = {
  message: string;
  email?: string;
  otpExpiresAt?: string;
  otpResendAvailableAt?: string;
};
// line 63
export type ResetPasswordResponse = {
  message: string;
};
// line 67
export type LogoutResponse = {
  message: string;
};
```

### edutrack_fe/types/invoice-template.ts

[edutrack_fe/types/invoice-template.ts](../../edutrack_fe/types/invoice-template.ts) — 45 dòng.

Exports: `InvoiceTemplate` (1), `SaveInvoiceTemplate` (17), `TemplateSaveMode` (22), `InvoiceRegion` (24), `InvoiceRegionRegistry` (30), `InvoiceImage` (31), `InvoiceImagePage` (41).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export type InvoiceTemplate = {
  id: string;
  name: string;
  type: "SYSTEM" | "CUSTOM";
  version: number;
  basedOnVersion: string;
  editorData: Record<string, unknown>;
  html: string;
  css: string;
  isDefault: boolean;
  status: "ACTIVE" | "ARCHIVED";
  readonly: boolean;
  createdAt?: string;
  updatedAt?: string;
};
// line 17
export type SaveInvoiceTemplate = Pick<
  InvoiceTemplate,
  "name" | "basedOnVersion" | "editorData" | "html" | "css"
> & { isDefault: true };
// line 22
export type TemplateSaveMode = "new" | "overwrite";
// line 24
export type InvoiceRegion = {
  key: string;
  label: string;
  height: number;
  html: string;
};
// line 30
export type InvoiceRegionRegistry = { regions: InvoiceRegion[]; css: string };
// line 31
export type InvoiceImage = {
  id: string;
  name: string;
  url: string;
  width?: number;
  height?: number;
  mimeType: string;
  size: number;
  createdAt: string;
};
// line 41
export type InvoiceImagePage = {
  images: InvoiceImage[];
  nextCursor: string | null;
};
```

### edutrack_fe/types/school.ts

[edutrack_fe/types/school.ts](../../edutrack_fe/types/school.ts) — 834 dòng.

Exports: `Gender` (1), `StudentStatus` (3), `ClassStatus` (5), `EnrollmentStatus` (7), `ClassScheduleSlot` (9), `ScheduleOverrideAction` (15), `SuspendFixedSchedulePayload` (21), `ResumeFixedSchedulePayload` (25), `UpdateEnrollmentStatusPayload` (30), `LatestFixedSchedule` (34), `ClassScheduleOverview` (43), `ClassTemporarySchedule` (50), `StudentParent` (63), `Student` (70), `CreateStudentPayload` (86), `UpdateStudentPayload` (100), `DeleteStudentMode` (104), `StudentBulkDeleteResult` (106), `StudentSortField` (119), `StudentSortOrder` (125), `StudentListFilters` (127), `StudentImportResult` (137), `Classroom` (148), `ClassroomDetail` (164), `ClassPriceHistoryEntry` (168), `CreateClassPayload` (175), `UpdateClassPayload` (186), `SaveFixedSchedulePayload` (190), `CreateTemporarySchedulePayload` (195), `UpdateTemporarySchedulePayload` (208), `ClassSessionScheduleType` (213), `SaveClassSessionContentPayload` (220), `ClassSessionContent` (229), `TeacherScheduleEventType` (241), `TeacherScheduleClass` (249), `TeacherScheduleDay` (257), `TeacherScheduleEvent` (262), `TeacherWeekSchedule` (283), `DashboardTodayLesson` (291), `DashboardRevenueStats` (297), `DashboardMonthlyRevenue` (306), `DashboardRevenueChartData` (312), `DashboardPendingPayment` (321), `DashboardOverviewData` (344), `ScheduleConflict` (366), `ScheduleConflictResult` (371), `ScheduleAvailabilityPayload` (375), `ScheduleTimeSlot` (381), `ScheduleAvailability` (382), `EnrollmentResponse` (384), `EnrollmentBulkResponse` (394), `RemoveStudentsBulkResponse` (406), `AttendanceStatus` (418), `AttendanceRecord` (420), `AttendanceResponse` (431), `TakeAttendanceRecordPayload` (446), `TakeAttendancePayload` (452), `TakeAttendanceBatchPayload` (460), `FlatAttendanceRecord` (464), `AttendanceSheetResponse` (473), `Exam` (478), `ExamScore` (488), `ExamSheetResponse` (497), `CreateExamPayload` (503), `UpdateExamPayload` (512), `TakeExamScoreEntry` (514), `TakeExamScoresBatchPayload` (522), `PaymentStatus` (526), `ReceiptPdfStatus` (532), `ReceiptScope` (533), `ReceiptTeacherSnapshot` (535), `ReceiptClassSnapshot` (550), `ReceiptStudentSnapshot` (558), `ReceiptSessionSnapshot` (566), `ReceiptExamSnapshot` (593), `ReceiptDetail` (608), `ReceiptListItem` (651), `BillingOverviewStudent` (675), `BillingOverview` (685), `StudentBillingOverviewClass` (699), `StudentBillingOverview` (715), `BillingClassSummary` (726), `BillingCandidates` (734), `IssueReceiptPayload` (751), `ReceiptPreviewResponse` (775), `FileDownloadResponse` (781), `ReceiptDownloadResponse` (787), `ReceiptBulkDownloadPayload` (789), `UpdateReceiptPaymentPayload` (793), `AiChatMessage` (804), `AiScheduleSessionResponse` (810), `AiChatResponse` (816), `AiSessionListItem` (820), `AiSessionDetail` (828).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export type Gender = "male" | "female" | "other";
// line 3
export type StudentStatus = "active" | "inactive";
// line 5
export type ClassStatus = "active" | "inactive" | "archived";
// line 7
export type EnrollmentStatus = "active" | "inactive";
// line 9
export type ClassScheduleSlot = {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
};
// line 15
export type ScheduleOverrideAction =
  | "reschedule"
  | "cancel"
  | "extra"
  | "one_on_one";
// line 21
export type SuspendFixedSchedulePayload = {
  suspendFrom: string;
};
// line 25
export type ResumeFixedSchedulePayload = {
  resumeFrom: string;
  schedules?: ClassScheduleSlot[];
};
// line 30
export type UpdateEnrollmentStatusPayload = {
  status: EnrollmentStatus;
};
// line 34
export type LatestFixedSchedule = {
  id: string;
  version: number;
  effectiveFrom: string;
  effectiveTo?: string | null;
  schedules: ClassScheduleSlot[];
  warnings?: ScheduleConflict[];
};
// line 43
export type ClassScheduleOverview = {
  fixedSchedules: LatestFixedSchedule[];
  latestFixedSchedule: LatestFixedSchedule | null;
  isFixedScheduleSuspended: boolean;
  temporarySchedules: ClassTemporarySchedule[];
};
// line 50
export type ClassTemporarySchedule = {
  id: string;
  classId: string;
  action: ScheduleOverrideAction;
  originalDate?: string;
  originalStartTime?: string;
  originalEndTime?: string;
  newDate?: string;
  startTime?: string;
  endTime?: string;
  reason?: string;
};
// line 63
export type StudentParent = {
  fullName?: string;
  phone?: string;
  relation?: string;
  note?: string;
};
// line 70
export type Student = {
  id: string;
  teacherId: string;
  studentCode: string;
  fullName: string;
  avatarUrl?: string;
  dateOfBirth?: string;
  gradeLevel?: string;
  gender?: Gender;
  phone?: string;
  parent?: StudentParent;
  address?: string;
  note?: string;
  status: StudentStatus;
};
// line 86
export type CreateStudentPayload = {
  studentCode?: string;
  fullName: string;
  gender: Gender;
  avatarUrl?: string;
  dateOfBirth?: string;
  gradeLevel?: string;
  phone?: string;
  parent?: StudentParent;
  address?: string;
  note?: string;
  status?: StudentStatus;
};
// line 100
export type UpdateStudentPayload = Partial<CreateStudentPayload> & {
  status?: StudentStatus;
};
// line 104
export type DeleteStudentMode = "deactivate" | "delete";
// line 106
export type StudentBulkDeleteResult = {
  totalCount: number;
  successCount: number;
  failedCount: number;
  mode: DeleteStudentMode;
  affectedStudents: Student[];
  errors: Array<{
    studentId: string;
    studentName?: string;
    message: string;
  }>;
};
// line 119
export type StudentSortField =
  | "fullName"
  | "gradeLevel"
  | "createdAt"
  | "updatedAt";
// line 125
export type StudentSortOrder = "asc" | "desc";
// line 127
export type StudentListFilters = {
  search?: string;
  status?: StudentStatus;
  gradeLevel?: string;
  sortBy?: StudentSortField;
  sortOrder?: StudentSortOrder;
  limit?: string;
  offset?: string;
};
// line 137
export type StudentImportResult = {
  totalRows: number;
  successCount: number;
  failedCount: number;
  createdStudents: Student[];
  errors: Array<{
    row: number;
    message: string;
  }>;
};
// line 148
export type Classroom = {
  id: string;
  teacherId: string;
  name: string;
  description?: string;
  imageUrl: string;
  colorIndex: number;
  colorHex?: string;
  regularPrice: number;
  makeupPrice: number;
  priceEffectiveFrom?: string | null;
  status: ClassStatus;
  studentCount: number;
  latestFixedSchedule: LatestFixedSchedule | null;
};
// line 164
export type ClassroomDetail = Classroom & {
  students: Student[];
};
// line 168
export type ClassPriceHistoryEntry = {
  id: string | null;
  regularPrice: number;
  makeupPrice: number;
  effectiveFrom: string | null;
};
// line 175
export type CreateClassPayload = {
  name: string;
  description?: string;
  imageUrl?: string;
  colorIndex?: number;
  colorHex?: string;
  regularPrice: number;
  makeupPrice: number;
  priceEffectiveFrom?: string;
};
// line 186
export type UpdateClassPayload = Partial<CreateClassPayload> & {
  status?: ClassStatus;
};
// line 190
export type SaveFixedSchedulePayload = {
  effectiveFrom: string;
  schedules: ClassScheduleSlot[];
};
// line 195
export type CreateTemporarySchedulePayload = {
  action: ScheduleOverrideAction;
  originalDate?: string;
  originalStartTime?: string;
  originalEndTime?: string;
  newDate?: string;
  startTime?: string;
  endTime?: string;
  reason?: string;
  topic?: string;
  content?: string;
};
// line 208
export type UpdateTemporarySchedulePayload = Omit<
  CreateTemporarySchedulePayload,
  "topic" | "content"
>;
// line 213
export type ClassSessionScheduleType =
  | "fixed"
  | "temporary"
  | "extra"
  | "one_on_one"
  | "manual";
// line 220
export type SaveClassSessionContentPayload = {
  date: string;
  startTime: string;
  endTime: string;
  scheduleType?: ClassSessionScheduleType;
  topic?: string;
  content?: string;
};
// line 229
export type ClassSessionContent = {
  id: string;
  classId: string;
  date: string;
  startTime: string;
  endTime: string;
  scheduleType: ClassSessionScheduleType;
  status: "scheduled" | "completed" | "cancelled";
  topic?: string;
  content?: string;
};
// line 241
export type TeacherScheduleEventType =
  | "fixed"
  | "extra"
  | "one_on_one"
  | "reschedule"
  | "cancel"
  | "manual";
// line 249
export type TeacherScheduleClass = {
  id: string;
  name: string;
  imageUrl: string;
  colorIndex: number;
  colorHex?: string;
};
// line 257
export type TeacherScheduleDay = {
  date: string;
  dayOfWeek: number;
};
// line 262
export type TeacherScheduleEvent = {
  id: string;
  classId: string;
  className: string;
  classImageUrl: string;
  colorIndex: number;
  colorHex?: string;
  date: string;
  dayOfWeek: number;
  startTime?: string;
  endTime?: string;
  type: TeacherScheduleEventType;
  reason?: string;
  originalDate?: string;
  originalStartTime?: string;
  originalEndTime?: string;
  topic?: string;
  content?: string;
  lessonContent?: string;
};
// line 283
export type TeacherWeekSchedule = {
  weekStart: string;
  weekEnd: string;
  days: TeacherScheduleDay[];
  classes: TeacherScheduleClass[];
  events: TeacherScheduleEvent[];
};
// line 291
export type DashboardTodayLesson = TeacherScheduleEvent & {
  displayTitle: string;
  statusLabel: string;
  typeLabel: string;
};
// line 297
export type DashboardRevenueStats = {
  issuedAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  paidReceiptCount: number;
  pendingReceiptCount: number;
  receiptCount: number;
};
// line 306
export type DashboardMonthlyRevenue = {
  month: number;
  issuedAmount: number;
  collectedAmount: number;
};
// line 312
export type DashboardRevenueChartData = {
  year: number | null;
  points: Array<{
    period: number;
    issuedAmount: number;
    collectedAmount: number;
  }>;
};
// line 321
export type DashboardPendingPayment = {
  id: string;
  classId?: string;
  className: string;
  colorHex?: string;
  dueDate?: string | null;
  issuedAt?: string;
  lessonCount: number;
  paidAmount: number;
  parentName: string;
  parentPhone: string;
  paymentStatus: PaymentStatus;
  pdfStatus?: ReceiptPdfStatus;
  periodEnd?: string;
  periodStart?: string;
  receiptNumber?: string;
  remainingAmount: number;
  studentCode?: string;
  studentId?: string;
  studentName: string;
  totalAmount: number;
};
// line 344
export type DashboardOverviewData = {
  generatedAt: string;
  today: string;
  stats: {
    activeClassCount: number;
    activeStudentCount: number;
    todaySessionCount: number;
    unreadNotificationCount: number;
    pendingPaymentCount: number;
  };
  revenue: {
    year: number;
    availableYears?: number[];
    monthly: DashboardMonthlyRevenue[];
    currentMonth: DashboardRevenueStats;
    collectedThisMonth: number;
    overall: DashboardRevenueStats;
  };
  todayLessons: DashboardTodayLesson[];
  pendingPayments: DashboardPendingPayment[];
};
// line 366
export type ScheduleConflict = {
  classId: string; className: string; scheduleId: string;
  date: string; startTime: string; endTime: string;
  type: "fixed" | "temporary"; message: string;
};
// line 371
export type ScheduleConflictResult = {
  blockingConflicts: ScheduleConflict[];
  warnings: ScheduleConflict[];
};
// line 375
export type ScheduleAvailabilityPayload = {
  classId: string; mode: "fixed" | "temporary"; date: string;
  dayOfWeek?: number; duration: number; startTime: string; endTime: string;
  ignoreOverrideId?: string; originalDate?: string;
  originalStartTime?: string; originalEndTime?: string;
};
// line 381
export type ScheduleTimeSlot = { startTime: string; endTime: string };
// line 382
export type ScheduleAvailability = { slots: ScheduleTimeSlot[]; warnings: ScheduleConflict[] };
// line 384
export type EnrollmentResponse = {
  id: string;
  classId: string;
  studentId: string;
  status: EnrollmentStatus;
  joinedAt: string;
  leftAt?: string | null;
  student: Student;
};
// line 394
export type EnrollmentBulkResponse = {
  totalCount: number;
  successCount: number;
  failedCount: number;
  enrollments: EnrollmentResponse[];
  errors: Array<{
    studentId: string;
    studentName?: string;
    message: string;
  }>;
};
// line 406
export type RemoveStudentsBulkResponse = {
  totalCount: number;
  successCount: number;
  failedCount: number;
  removedStudents: Student[];
  errors: Array<{
    studentId: string;
    studentName?: string;
    message: string;
  }>;
};
// line 418
export type AttendanceStatus = "present" | "absent" | "excused" | "late";
// line 420
export type AttendanceRecord = {
  id: string;
  studentId: string;
  studentName: string;
  studentCode: string;
  studentAvatar?: string;
  status: AttendanceStatus;
  note?: string;
  isBilled?: boolean;
};
// line 431
export type AttendanceResponse = {
  sessionId: string | null;
  classId: string;
  date: string;
  startTime: string;
  endTime: string;
  records: AttendanceRecord[];
  summary: {
    total: number;
    present: number;
    absent: number;
    excused: number;
  };
};
// line 446
export interface TakeAttendanceRecordPayload {
  studentId: string;
  status?: AttendanceStatus | null;
  note?: string;
}
// line 452
export type TakeAttendancePayload = {
  date: string;
  startTime: string;
  endTime: string;
  scheduleEventType?: Exclude<TeacherScheduleEventType, "cancel"> | "manual";
  records: TakeAttendanceRecordPayload[];
};
// line 460
export type TakeAttendanceBatchPayload = {
  sessions: TakeAttendancePayload[];
};
// line 464
export type FlatAttendanceRecord = {
  id: string;
  sessionId: string;
  studentId: string;
  status: AttendanceStatus;
  note: string;
  isBilled?: boolean;
};
// line 473
export type AttendanceSheetResponse = {
  sessions: TeacherScheduleEvent[];
  records: FlatAttendanceRecord[];
};
// line 478
export type Exam = {
  id: string;
  title: string;
  testDate: string;
  maxScore: number;
  description?: string;
  fileUrl?: string;
  fileName?: string;
};
// line 488
export type ExamScore = {
  id: string;
  examId: string;
  studentId: string;
  score: number;
  note?: string;
  evidenceImages?: string[];
};
// line 497
export type ExamSheetResponse = {
  students: Student[];
  exams: Exam[];
  scores: ExamScore[];
};
// line 503
export type CreateExamPayload = {
  title: string;
  testDate: string;
  maxScore: number;
  description?: string;
  fileUrl?: string;
  fileName?: string;
};
// line 512
export type UpdateExamPayload = Partial<CreateExamPayload>;
// line 514
export type TakeExamScoreEntry = {
  examId: string;
  studentId: string;
  score: number | null;
  note?: string;
  evidenceImages?: string[];
};
// line 522
export type TakeExamScoresBatchPayload = {
  scores: TakeExamScoreEntry[];
};
// line 526
export type PaymentStatus =
  | "unpaid"
  | "partially_paid"
  | "paid"
  | "cancelled";
// line 532
export type ReceiptPdfStatus = "pending" | "generated" | "failed";
// line 533
export type ReceiptScope = "class" | "multi_class";
// line 535
export type ReceiptTeacherSnapshot = {
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  avatarUrl?: string;
  bankAccountName?: string;
  bankAccountNumber?: string;
  bankName?: string;
  bankCode?: string;
  bankBin?: string;
  bankLogoUrl?: string;
  hasPaymentQr: boolean;
};
// line 550
export type ReceiptClassSnapshot = {
  classId?: string;
  className: string;
  colorHex?: string;
  regularPrice: number;
  makeupPrice: number;
};
// line 558
export type ReceiptStudentSnapshot = {
  studentCode?: string;
  fullName: string;
  phone?: string;
  parentName?: string;
  parentPhone?: string;
};
// line 566
export type ReceiptSessionSnapshot = {
  tuitionEntryId: string;
  attendanceId?: string;
  sequence: number;
  sessionId?: string;
  classId?: string;
  attendedClassId?: string;
  billingClassId?: string;
  makeupForClassId?: string;
  date: string;
  startTime?: string;
  endTime?: string;
  className: string;
  attendedClassName?: string;
  billingClassName?: string;
  makeupForClassName?: string;
  classColorHex?: string;
  topic?: string;
  content?: string;
  attendanceStatus: AttendanceStatus;
  scheduleType?: ClassSessionScheduleType;
  tuitionType: string;
  unitPrice: number;
  amount: number;
  note?: string;
};
// line 593
export type ReceiptExamSnapshot = {
  examId?: string;
  examScoreId?: string;
  classId?: string;
  className: string;
  title: string;
  date: string;
  score: number;
  maxScore: number;
  description?: string;
  note?: string;
  evidenceImages?: string[];
  teacherRemark?: string;
};
// line 608
export type ReceiptDetail = {
  template?: { id: string; name: string; version: number; revision: string };
  id: string;
  teacherId: string;
  classId: string;
  classIds?: string[];
  primaryClassId?: string;
  scopeType?: ReceiptScope;
  studentId: string;
  billingCycleId?: string | null;
  receiptNumber: string;
  issuedAt: string;
  periodStart: string;
  periodEnd: string;
  dueDate?: string | null;
  reason: "cycle_completed" | "manual_early";
  teacherSnapshot: ReceiptTeacherSnapshot;
  classSnapshot: ReceiptClassSnapshot;
  classSnapshots?: ReceiptClassSnapshot[];
  studentSnapshot: ReceiptStudentSnapshot;
  sessions: ReceiptSessionSnapshot[];
  exams: ReceiptExamSnapshot[];
  lessonCount: number;
  subtotal: number;
  discountAmount: number;
  adjustmentAmount: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  paidAmount: number;
  paidAt?: string | null;
  note?: string;
  teacherComment?: string;
  strengthsComment?: string;
  improvementsComment?: string;
  generalComment?: string;
  paymentNote?: string;
  paymentProofUrl?: string;
  pdfStatus: ReceiptPdfStatus;
  pdfUrl?: string | null;
  pdfGeneratedAt?: string | null;
  pdfFailedReason?: string | null;
};
// line 651
export type ReceiptListItem = {
  id: string;
  classId: string;
  classIds?: string[];
  primaryClassId?: string;
  scopeType?: ReceiptScope;
  studentId: string;
  receiptNumber: string;
  issuedAt: string;
  periodStart: string;
  periodEnd: string;
  studentName: string;
  className: string;
  classSnapshots?: ReceiptClassSnapshot[];
  lessonCount: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  paidAmount?: number;
  paidAt?: string | null;
  paymentNote?: string;
  pdfStatus: ReceiptPdfStatus;
  pdfUrl?: string | null;
};
// line 675
export type BillingOverviewStudent = {
  student: Student;
  unbilledLessonCount: number;
  unbilledAmount: number;
  firstUnbilledSessionDate?: string;
  lastUnbilledSessionDate?: string;
  reachedSuggestedCycle: boolean;
  latestReceipt?: ReceiptListItem | null;
};
// line 685
export type BillingOverview = {
  classId: string;
  className: string;
  regularPrice: number;
  makeupPrice: number;
  totals: {
    students: number;
    unbilledLessonCount: number;
    unbilledAmount: number;
    readyToIssueCount: number;
  };
  students: BillingOverviewStudent[];
};
// line 699
export type StudentBillingOverviewClass = {
  class: {
    id: string;
    name: string;
    colorHex?: string;
    regularPrice: number;
    makeupPrice: number;
  };
  unbilledLessonCount: number;
  unbilledAmount: number;
  firstUnbilledSessionDate?: string;
  lastUnbilledSessionDate?: string;
  reachedSuggestedCycle: boolean;
  latestReceipt?: ReceiptListItem | null;
};
// line 715
export type StudentBillingOverview = {
  student: Student;
  classes: StudentBillingOverviewClass[];
  totals: {
    classes: number;
    unbilledLessonCount: number;
    unbilledAmount: number;
    readyToIssueCount: number;
  };
};
// line 726
export type BillingClassSummary = {
  id: string;
  name: string;
  colorHex?: string;
  regularPrice: number;
  makeupPrice: number;
};
// line 734
export type BillingCandidates = {
  class: BillingClassSummary;
  classes?: BillingClassSummary[];
  scopeType?: ReceiptScope;
  student: Student;
  periodStart: string;
  periodEnd: string;
  suggestedTuitionEntryIds: string[];
  tuitionEntries: ReceiptSessionSnapshot[];
  exams: ReceiptExamSnapshot[];
  summary: {
    unbilledLessonCount: number;
    unbilledAmount: number;
    examCount: number;
  };
};
// line 751
export type IssueReceiptPayload = {
  templateId?: string;
  templateRevision?: string;
  scopeType?: ReceiptScope;
  classIds?: string[];
  fromDate?: string;
  toDate?: string;
  dueDate?: string;
  tuitionEntryIds?: string[];
  targetSessionCount?: number;
  discountAmount?: number;
  adjustmentAmount?: number;
  note?: string;
  teacherComment?: string;
  strengthsComment?: string;
  improvementsComment?: string;
  generalComment?: string;
  paymentNote?: string;
  examRemarks?: Array<{
    examScoreId: string;
    teacherRemark: string;
  }>;
};
// line 775
export type ReceiptPreviewResponse = {
  template: { id: string; name: string; version: number; revision: string };
  receipt: ReceiptDetail;
  html: string;
};
// line 781
export type FileDownloadResponse = {
  blob: Blob;
  contentType?: string;
  fileName: string;
};
// line 787
export type ReceiptDownloadResponse = FileDownloadResponse;
// line 789
export type ReceiptBulkDownloadPayload = {
  receiptIds: string[];
};
// line 793
export type UpdateReceiptPaymentPayload = {
  paymentStatus: Exclude<PaymentStatus, "cancelled">;
  paidAmount?: number;
  paidAt?: string;
  paymentNote?: string;
  paymentProofUrl?: string;
  paymentProofPublicId?: string;
};
// line 804
export type AiChatMessage = {
  role: "user" | "ai";
  text: string;
  timestamp: string;
};
// line 810
export type AiScheduleSessionResponse = {
  sessionId: string;
  scheduleContext: string;
  greeting: string;
};
// line 816
export type AiChatResponse = {
  reply: string;
};
// line 820
export type AiSessionListItem = {
  sessionId: string;
  messageCount: number;
  lastActivityAt: string;
  createdAt: string;
  preview: string;
};
// line 828
export type AiSessionDetail = {
  sessionId: string;
  messages: AiChatMessage[];
  scheduleContext: string;
  createdAt: string;
};
```

### edutrack_fe/types/user.ts

[edutrack_fe/types/user.ts](../../edutrack_fe/types/user.ts) — 77 dòng.

Exports: `UserRole` (1), `PushDeviceType` (3), `PushDevice` (5), `PushStatus` (15), `PaymentBank` (23), `User` (32), `UpdateProfilePayload` (54), `PaymentQrUploadResponse` (65), `ChangePasswordPayload` (73).

Type contracts / enum values (mã khai báo tại mốc khảo sát):

```typescript
// line 1
export type UserRole = "teacher";
// line 3
export type PushDeviceType = "desktop" | "mobile" | "tablet" | "unknown";
// line 5
export type PushDevice = {
  id: string;
  type: PushDeviceType;
  name: string;
  browser: string | null;
  os: string | null;
  registeredAt: string | null;
  lastSeenAt: string | null;
};
// line 15
export type PushStatus = {
  configured: boolean;
  publicKey: string | null;
  subscriptionCount: number;
  devices?: PushDevice[];
  configurationError?: string;
};
// line 23
export type PaymentBank = {
  id: number;
  name: string;
  code: string;
  bin: string;
  shortName: string;
  logo: string;
};
// line 32
export type User = {
  id: string;
  fullName: string;
  avatarUrl?: string;
  phone?: string;
  address?: string;
  bio?: string;
  bankAccountName?: string;
  bankAccountNumber?: string;
  bankName?: string;
  bankCode?: string;
  bankBin?: string;
  bankLogoUrl?: string;
  email: string;
  role: UserRole;
  isEmailVerified: boolean;
  hasPaymentQr: boolean;
  paymentQrImageContentType?: string;
  paymentQrImageSize?: number;
  paymentQrImageUpdatedAt?: string;
};
// line 54
export type UpdateProfilePayload = {
  fullName?: string;
  avatarUrl?: string;
  phone?: string;
  address?: string;
  bio?: string;
  bankAccountName?: string;
  bankAccountNumber?: string;
  bankBin?: string;
};
// line 65
export type PaymentQrUploadResponse = User & {
  paymentQrBankDetection?: {
    bankBin: string;
    bankLogoUrl: string;
    bankName: string;
  };
};
// line 73
export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};
```

