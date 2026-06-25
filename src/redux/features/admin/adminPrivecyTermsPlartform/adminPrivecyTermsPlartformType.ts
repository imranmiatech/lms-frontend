export interface PlatformSettings {
  id?: string;
  platformName: string;
  contactEmail: string;
  location: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LegalContent {
  id?: string;
  privacyPolicy: string;
  termsAndConditions: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PlatformSettingsResponse {
  success: boolean;
  message: string;
  data: PlatformSettings | null;
}

export interface LegalContentResponse {
  success: boolean;
  message: string;
  data: LegalContent | null;
}

export interface PrivacyPolicyResponse {
  success: boolean;
  message: string;
  data: {
    privacyPolicy: string;
  };
}

export interface TermsConditionsResponse {
  success: boolean;
  message: string;
  data: {
    termsAndConditions: string;
  };
}
