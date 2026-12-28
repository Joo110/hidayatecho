interface ImportMetaEnv {
  readonly VITE_SITE_URL: string;
  readonly VITE_BASE_PATH?: string;
  readonly VITE_CONTACT_ENDPOINT?: string;
  readonly VITE_SHOW_CONTENT_NOTES?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
