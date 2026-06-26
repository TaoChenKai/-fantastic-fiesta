// API 请求工具
const BASE_URL = 'https://api.your-domain.com'

function request(url, options = {}) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': uni.getStorageSync('token') || ''
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          reject(res)
        }
      },
      fail: reject
    })
  })
}

// 用户
export const login = (phone, code) => request('/api/auth/login', { method: 'POST', data: { phone, code } })
export const getUserInfo = () => request('/api/user/info')

// 上传
export const uploadImage = (filePath) => {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: BASE_URL + '/api/upload/image',
      filePath,
      name: 'file',
      success: (res) => resolve(JSON.parse(res.data)),
      fail: reject
    })
  })
}

// 订单
export const createOrder = (data) => request('/api/orders/create', { method: 'POST', data })
export const getOrderList = (page = 1) => request(`/api/orders/list?page=${page}`)
export const getOrderDetail = (id) => request(`/api/orders/detail?id=${id}`)

// 预览
export const getPreview = (data) => request('/api/preview/render', { method: 'POST', data })

export default { login, getUserInfo, uploadImage, createOrder, getOrderList, getOrderDetail, getPreview }
