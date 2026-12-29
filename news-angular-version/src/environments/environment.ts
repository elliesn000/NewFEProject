export const environment = {
    production: false,
    baseUrl: 'http://localhost:5020/api'
};

export const API_URL = {
  articles: {
    publicList: `${environment.baseUrl}/articles`,
    byId: (id: number) => `${environment.baseUrl}/articles/${id}`,
    adminList: `${environment.baseUrl}/articles/admin`,
    create: `${environment.baseUrl}/articles/admin/create`,
    edit: (id: number) => `${environment.baseUrl}/articles/admin/${id}/edit`,
    publish: (id: number) => `${environment.baseUrl}/articles/admin/${id}/status`,
    softDelete: (id: number) => `${environment.baseUrl}/articles/admin/${id}/softDelete`,
  },
  users: {
    list: `${environment.baseUrl}/users`,
    register: `${environment.baseUrl}/users/register`,
    login: `${environment.baseUrl}/users/login`,
  },
};
