# Troubleshooting Guide - EDS Mobile App

## 🔐 Login Issues

### Problem: Cannot login / JWT token issues

#### **Root Cause:**
The mobile app now uses secure storage (Capacitor Preferences) instead of localStorage for better mobile compatibility.

#### **Solutions:**

1. **Install Required Dependencies:**
   ```bash
   cd eds_mobile
   chmod +x install-dependencies.sh
   ./install-dependencies.sh
   ```

2. **Check Backend Connection:**
   - Ensure your backend server is running on `http://localhost:3000`
   - Test the connection using the debug component on the login page
   - Check browser console for network errors

3. **Clear Storage:**
   - Use the "Clear All Storage" button in the debug component
   - Or manually clear browser storage in dev tools

4. **Verify API Endpoints:**
   - Backend should have `/api/v1/auth/login` endpoint
   - Response should include `success`, `user`, and `token` fields

#### **Debug Steps:**

1. **Enable Debug Mode:**
   - The debug component is temporarily added to the login page
   - It shows platform info, storage status, and connection test

2. **Check Console Logs:**
   - Open browser dev tools (F12)
   - Look for login attempt logs starting with 🔐
   - Check for any network errors or API response issues

3. **Test Backend Directly:**
   ```bash
   curl -X POST http://localhost:3000/api/v1/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@example.com","password":"password"}'
   ```

## 🔧 Storage Issues

### Problem: Data not persisting between sessions

#### **Solutions:**

1. **Check Platform Detection:**
   - Debug component shows if running as native or web
   - Web uses localStorage, native uses Capacitor Preferences

2. **Clear Corrupted Storage:**
   ```javascript
   // In browser console
   localStorage.clear();
   sessionStorage.clear();
   ```

3. **Verify Storage Service:**
   - Check if StorageService is properly injected
   - Look for storage errors in console

## 🌐 Network Issues

### Problem: API calls failing

#### **Common Causes:**
- Backend server not running
- CORS issues
- Wrong API URL
- Network connectivity

#### **Solutions:**

1. **Check Backend Server:**
   ```bash
   cd server
   node server.js
   ```

2. **Verify API URL:**
   - Check `apiUrl` in `auth.service.ts` and `api.service.ts`
   - Should be `http://localhost:3000/api/v1`

3. **Test CORS:**
   - Backend should allow requests from `http://localhost:8100`
   - Check CORS configuration in your backend

## 📱 Mobile-Specific Issues

### Problem: App not working on mobile device

#### **Solutions:**

1. **Build for Mobile:**
   ```bash
   ionic capacitor add ios
   ionic capacitor add android
   ionic capacitor run ios
   ionic capacitor run android
   ```

2. **Update API URL for Mobile:**
   - Change `localhost` to your computer's IP address
   - Example: `http://192.168.1.100:3000/api/v1`

3. **Check Capacitor Plugins:**
   ```bash
   npx cap sync
   ```

## 🔍 Debugging Tools

### Debug Component Features:
- **Platform Info**: Shows if running on web/iOS/Android
- **Storage Status**: Lists all stored keys
- **User Status**: Shows current login state
- **Token Status**: Indicates if JWT token is present
- **Connection Test**: Tests backend connectivity
- **Clear Storage**: Removes all stored data

### Console Logging:
- Login attempts: `🔐 Attempting login with:`
- Login success: `✅ Login successful, redirecting...`
- Login failure: `❌ Login failed:`
- Storage errors: Check for storage-related error messages

## 🚀 Quick Fixes

### 1. Complete Reset:
```bash
cd eds_mobile
rm -rf node_modules
npm install
./install-dependencies.sh
ionic serve
```

### 2. Clear All Data:
- Use debug component "Clear All Storage" button
- Or clear browser data manually
- Restart the app

### 3. Check Dependencies:
```bash
npm list @capacitor/preferences
npm list @ionic/angular
```

## 📋 Checklist

Before reporting issues, verify:

- [ ] Backend server is running on correct port
- [ ] Dependencies are installed (`npm install`)
- [ ] Capacitor Preferences plugin is installed
- [ ] Browser console shows no errors
- [ ] Debug component shows correct platform info
- [ ] API endpoints are accessible
- [ ] CORS is properly configured
- [ ] Storage is not corrupted

## 🆘 Getting Help

If issues persist:

1. **Check Console Logs:**
   - Open browser dev tools
   - Look for error messages
   - Note any network failures

2. **Use Debug Component:**
   - Test backend connection
   - Check storage status
   - Clear storage if needed

3. **Verify Backend:**
   - Test API endpoints directly
   - Check server logs
   - Verify database connection

4. **Report Issues:**
   - Include console error messages
   - Mention platform (web/mobile)
   - Provide debug component output
   - Include steps to reproduce

## 🔄 Recovery Steps

If the app is completely broken:

1. **Full Reset:**
   ```bash
   cd eds_mobile
   rm -rf node_modules package-lock.json
   npm install
   npm install @capacitor/preferences
   ionic serve
   ```

2. **Clear All Storage:**
   - Browser: Clear site data in dev tools
   - Mobile: Uninstall and reinstall app

3. **Verify Backend:**
   - Restart backend server
   - Test with Postman or curl
   - Check database connectivity

The mobile app should now work correctly with proper JWT token storage and handling! 🎉
