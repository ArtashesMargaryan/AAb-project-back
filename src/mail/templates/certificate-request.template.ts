import { CreateCertificateRequestDto } from '../../certificate-request/dto/create-certificate-request.dto';
import { escapeHtml, escapeHtmlMultiline } from '../../common/utils/sanitize.util';
import { renderLayout, row } from './layout.template';

export function buildCertificateRequestEmailHtml(
  dto: CreateCertificateRequestDto,
  submittedAt: string,
): string {
  const certificateType =
    dto.certificateType === 'Այլ' && dto.customCertificateType
      ? `${dto.certificateType} (${dto.customCertificateType})`
      : dto.certificateType;

  const rows = [
    row('Աշխատակցի անուն', escapeHtml(dto.firstName)),
    row('Աշխատակցի ազգանուն', escapeHtml(dto.lastName)),
    row('Տեղամաս', escapeHtml(dto.site)),
    row('Հաստիք', escapeHtml(dto.position)),
    row('Դիմումի ամսաթիվ', escapeHtml(dto.requestDate)),
    row('Տեղեկանքի տեսակը', escapeHtml(certificateType)),
    row('Լրացուցիչ նշում', dto.note ? escapeHtmlMultiline(dto.note) : '—'),
    row('Ուղարկման ամսաթիվ և ժամ', escapeHtml(submittedAt)),
  ].join('');

  return renderLayout('Տեղեկանքի ստացման նոր դիմում', rows);
}
