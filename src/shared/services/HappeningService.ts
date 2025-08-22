import { Api } from '@/shared/services/axios-config';
import { Environment } from '@/shared/config';
import { IHappeningResponse } from '@/shared/types';


const read = async (page = 1, search = '', happening = '' ): Promise<IHappeningResponse> => {
  const  {data} = await Api.get(`/happening${happening ? (`/${happening}`) : ''}?public_token=${Environment.PUBLIC_TOKEN}&page=${page}&limit=${Environment.LIMITE_DE_LINHAS}&search=${search}`);
  return data;
};

/*
const create = async (invitation: IInvitation): Promise<IResponseInvitation> => {
  const { data } = await Api.post('/invitations', { Invitation: invitation });
  return data;
};

const update = async (invitation: IInvitation): Promise<IResponseInvitation> => {
  const { data } = await Api.put(`/invitations/${invitation.id_program_invitation}`, invitation);
  return data;
};

const destroy = async (id: string): Promise<IResponseInvitation> => {
  const { data } = await Api.delete(`/invitations/${id}`);
  return data;
};

const upload = async (invitations: IInvitationImportList): Promise<IResponseInvitation> => {
  const { data } = await Api.post('/invitations', { Invitations: invitations });
  return data;
};
*/

export const HappeningService = {
  //create,
  read,
  //update,
  //destroy,
  //upload
};
