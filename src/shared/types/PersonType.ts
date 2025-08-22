export interface IPerson {
  block_pf?: string;
  code_card_associado?: string;
  color_association_plan?: string;
  cpf_pf?: string;
  id_associado?: string;
  id_association_plan?: string;
  id_pf?: string;
  image_pf?: string;
  name_cidade?: string;
  name_pf?: string;
  name_tipo?: string;
  notification_pf?: string;
  shortname_association_plan?: string;
  sigla_estado?: string;
  situacao_pf?: string;
  status_associado?: string;
  status_pf?: string;
  validate_associado?: string;
}

export interface IPersonList {
  page?: number | null;
  per_page?: number | null;
  total?: number | null;
  total_pages?: number | null;
  data?: Array<IPerson> | null;
}
