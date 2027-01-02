import Cookies from 'js-cookie'
import { AuthLogout } from './api'
import { router } from './router'
import { ApiError } from './types/infer/errs'

export async function doLogout() {
  try {
    const res = await AuthLogout()
    if (res === undefined) {
      Cookies.remove('id')
      Cookies.remove('email')
      Cookies.remove('name')
      Cookies.remove('role')
      localStorage.clear()
      router.push('/login')
    } else {
      alert('failed to logout')
    }
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown message')
    }
  }
}

const zeroTime = new Date(0);
zeroTime.setUTCFullYear(1, 0, 1);
zeroTime.setUTCHours(0, 0, 0, 0);

export const zeroTimeIso = zeroTime.toISOString()
