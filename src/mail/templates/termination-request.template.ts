import { CreateTerminationRequestDto } from '../../termination-request/dto/create-termination-request.dto';
import { escapeHtml, escapeHtmlMultiline } from '../../common/utils/sanitize.util';
import { renderLayout, row } from './layout.template';

export function buildTerminationRequestEmailHtml(
  dto: CreateTerminationRequestDto,
  submittedAt: string,
): string {
  const rows = [
    row('Աշխատակցի անուն', escapeHtml(dto.firstName)),
    row('Աշխատակցի ազգանուն', escapeHtml(dto.lastName)),
    row('Տեղամաս', escapeHtml(dto.site)),
    row('Հաստիք', escapeHtml(dto.position)),
    row('Անմիջական ղեկավար', escapeHtml(dto.directManager)),
    row('Աշխատանքից ազատման պատճառ', escapeHtmlMultiline(dto.reason)),
    row('Ազատման ամսաթիվ', escapeHtml(dto.terminationDate)),
    row('Ուղարկման ամսաթիվ և ժամ', escapeHtml(submittedAt)),
  ].join('');

  return renderLayout('Աշխատանքից ազատման նոր դիմում', rows);
}
