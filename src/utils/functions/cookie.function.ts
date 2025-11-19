export const getCookie = (name: string) => {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'))
  return match ? match[2] : null
}

export const setCookie = (name: string, value: string) => {
  document.cookie = `${name}=${value};path=/`
}
