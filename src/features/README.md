# Features Structure

Every screen lives in its own file, grouped by domain feature so you can edit any screen or plug in API calls later without hunting through giant files.

```text
src/features/
├── auth/             # Splash, Welcome, Onboarding, Login, OTP, Choose + authApi.ts
├── onboarding/       # Setup steps (Basic, Type, Niche, Portfolio), Preview, Live
├── discovery/        # HomeFeed, Categories, Search, Filters, CreatorProfile + creatorsApi.ts
├── connect/          # ContentDetail, Enquiry, Chat, Saved, Review + connectApi.ts
├── workspace/        # Dashboard, Upload, MyContent, Inbox, Notifications + postsApi.ts
├── account/          # MyProfile, EditProfile, Settings, Help, Blocked, Report, Delete + accountApi.ts
├── system/           # Empty/Loading/Error/Offline states + AllScreensMap
├── screenRegistry.tsx
└── index.ts
```

## Connecting Real APIs Later

1. Set `EXPO_PUBLIC_API_BASE_URL` in `.env.local`.
2. Update endpoint paths in `src/services/endpoints.ts`.
3. Call the matching feature service (`authApi`, `creatorsApi`, `connectApi`, `postsApi`, `accountApi`) from your screens or Redux thunks — all built on the shared Axios client in `src/services/apiClient.ts`.
4. Replace local mock actions in `src/store/slices/kreweSlice.ts` as each endpoint goes live.
