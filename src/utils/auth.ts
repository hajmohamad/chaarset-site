const ACCESS_TOKEN_KEY = 'chaarset_access_token';
const REFRESH_TOKEN_KEY = 'chaarset_refresh_token';
const OTP_PHONE_KEY = 'otp_phone';

export function getAuthTokens(): { accessToken: string | null; refreshToken: string | null } {
  return {
    accessToken: sessionStorage.getItem(ACCESS_TOKEN_KEY),
    refreshToken: sessionStorage.getItem(REFRESH_TOKEN_KEY),
  };
}

export function setAuthTokens(accessToken: string, refreshToken: string): void {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function setAccessToken(accessToken: string): void {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
}

export function clearAuthTokens(): void {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function getOtpPhone(): string | null {
  return sessionStorage.getItem(OTP_PHONE_KEY);
}

export function setOtpPhone(phone: string): void {
  sessionStorage.setItem(OTP_PHONE_KEY, phone);
}
