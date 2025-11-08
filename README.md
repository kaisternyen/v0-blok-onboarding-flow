# Blok onboarding flow

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/pedroschotts-projects/v0-blok-onboarding-flow)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/ewfDdzPtboX)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/pedroschotts-projects/v0-blok-onboarding-flow](https://vercel.com/pedroschotts-projects/v0-blok-onboarding-flow)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/ewfDdzPtboX](https://v0.app/chat/ewfDdzPtboX)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository

## Environment Variables

### Mixpanel Setup

1. Get your **Project Token** from [Mixpanel Project Settings](https://mixpanel.com/project/settings)
   - ⚠️ Use the **Project Token** (not API Secret) - it's safe for client-side use
   - The API Secret is only for server-side API calls

2. Create a `.env.local` file in the root directory:
   ```bash
   NEXT_PUBLIC_MIXPANEL_TOKEN=your_project_token_here
   ```

3. For Vercel deployment, add the environment variable in your Vercel project settings:
   - Go to your project settings → Environment Variables
   - Add `NEXT_PUBLIC_MIXPANEL_TOKEN` with your Project Token value

The app will work without the token (tracking will be skipped), but you need it to see events in Mixpanel.