# FlowNote - React Native App

A React Native app built with Expo, featuring Supabase integration for authentication, database, and storage, plus Paystack integration for payments.

## Setup Instructions

### 1. Environment Variables

Copy `.env.example` to `.env` and fill in your actual values:

```bash
cp .env.example .env
```

Update the following variables in `.env`:

- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `PAYSTACK_PUBLIC_KEY`: Your Paystack public key
- `PAYSTACK_SECRET_KEY`: Your Paystack secret key

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm start
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components
├── hooks/          # Custom React hooks
├── services/       # API services and configurations
├── navigation/     # Navigation setup
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Start on Android simulator
- `npm run ios` - Start on iOS simulator (macOS only)
- `npm run web` - Start web version
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Features

- ✅ React Navigation setup with Stack and Tab navigators
- ✅ Supabase client configuration
- ✅ Environment variables setup
- ✅ TypeScript support
- ✅ Prettier code formatting
- ✅ Clean folder structure

## Next Steps

1. Configure your Supabase project
2. Set up authentication flows
3. Implement recording functionality
4. Add Paystack payment integration
