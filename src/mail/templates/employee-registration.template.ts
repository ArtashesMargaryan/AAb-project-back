import { CreateEmployeeRegistrationDto } from '../../employee-registration/dto/create-employee-registration.dto';
import { escapeHtml } from '../../common/utils/sanitize.util';
import { renderLayout, row } from './layout.template';

export function buildEmployeeRegistrationEmailHtml(
  dto: CreateEmployeeRegistrationDto,
  submittedAt: string,
): string {
  const rows = [
    row('Աշխատակցի անուն', escapeHtml(dto.firstName)),
    row('Աշխատակցի ազգանուն', escapeHtml(dto.lastName)),
    row('Տեղամասի կոդը', escapeHtml(dto.siteCode)),
    row('Տեղամասի անվանումը', escapeHtml(dto.siteName)),
    row('Հաստիք', escapeHtml(dto.position)),
    row('Գրանցման հասցե', escapeHtml(dto.registrationAddress)),
    row('Փաստացի բնակության հասցե', escapeHtml(dto.actualAddress)),
    row('Հեռախոսահամար', escapeHtml(dto.phone)),
    row('Էլեկտրոնային հասցե', escapeHtml(dto.email)),
    row('Կոշիկի չափս', escapeHtml(String(dto.shoeSize))),
    row('Հագուստի չափս', escapeHtml(dto.clothingSize)),
    row('Պայմանավորված աշխատավարձ', `${escapeHtml(String(dto.salary))} ֏`),
    row('Ուղարկման ամսաթիվ և ժամ', escapeHtml(submittedAt)),
  ].join('');

  return renderLayout('Նոր աշխատակցի ընդունման հայտ', rows);
}
