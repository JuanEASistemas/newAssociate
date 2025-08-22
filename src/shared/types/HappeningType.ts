export interface IHappening {
  id_club?: string;
  name_club?:string;
  logo_club?:string;
  latitude_club?:string;
  longitude_club?:string;
  radius_club?:string;
  name_cidade?:string;
  sigla_estado?:string;
  name_modalitys?:string;
  name_championship?:string;
}

export interface IHappeningList {
  page?: number | null;
  per_page?: number | null;
  total?: number | null;
  total_pages?: number | null;
  data?: Array<IHappening> | null;
}

export interface IHappeningResponse {
  status: 'success' | 'error';
  message?: string;
  item?: IHappening;
  list?: IHappeningList
}
