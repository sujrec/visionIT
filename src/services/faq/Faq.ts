// import BaseAPIService from '@/@core/BaseAPIService'
// import type { APIPaginateResponse, APIResponse, APIResponseWithMessage } from '@/types/APIResponse'
// import { Faq } from '@/types/faq/Faq'

// export async function listFaq(params?: { page?: number; limit?: number; q?: string }) {
//   const { data } = await http.get('/faq', { params })
//   return data as { items: Faq[]; total: number }
// }

// export async function getFaq(id: string) {
//   const { data } = await http.get(`/faq/${id}`)
//   return data as Faq
// }

// export async function createFaq(payload: Pick<Faq, 'question' | 'answer' | 'isActive'>) {
//   const { data } = await http.post('/faq', payload)
//   return data as Faq
// }

// export async function updateFaq(id: string, payload: Partial<Pick<Faq, 'question' | 'answer' | 'isActive'>>) {
//   const { data } = await http.put(`/faq/${id}`, payload)
//   return data as Faq
// }

// export async function deleteFaq(id: string) {
//   await http.delete(`/faq/${id}`)
// }
