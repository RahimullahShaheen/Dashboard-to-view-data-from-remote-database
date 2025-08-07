# Authentication Setup Guide

## 1. Create User Credentials Table

Run the SQL script in `USER_CREDENTIALS_TABLE.sql` to create the authentication table:

```sql
-- User Credentials Table for Authentication
CREATE TABLE public.user_credentials (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email        TEXT    NOT NULL UNIQUE,
  password     TEXT    NOT NULL,
  role         TEXT    DEFAULT 'user',
  created_at   TIMESTAMPTZ DEFAULT now(),
  updated_at   TIMESTAMPTZ DEFAULT now()
);
```

## 2. Sample Users

The script includes sample users for testing:

- **Email**: `admin@example.com` | **Password**: `admin123` | **Role**: `admin`
- **Email**: `user@example.com` | **Password**: `user123` | **Role**: `user`
- **Email**: `test@example.com` | **Password**: `test123` | **Role**: `user`

## 3. Custom Authentication Features

This application uses a custom authentication system instead of Supabase Auth:

- ✅ **Custom User Credentials Table**
- ✅ **Email/Password Authentication**
- ✅ **User Roles (admin/user)**
- ✅ **Session Management with localStorage**
- ✅ **Secure Login/Logout**

## 4. Test the Authentication

1. **Start the application**: `npm start`
2. **Go to**: `http://localhost:3000`
3. **You'll see the login page**
4. **Sign in** with one of the sample credentials above
5. **Or sign up** with a new email/password

## 5. Authentication Flow

1. **Login**: User enters email/password
2. **Validation**: System checks against `user_credentials` table
3. **Session**: User data stored in localStorage
4. **Dashboard**: Access granted to authenticated users
5. **Logout**: Session cleared from localStorage

## 6. Security Considerations

⚠️ **Important**: This is a basic implementation. For production:

1. **Hash Passwords**: Use bcrypt or similar
2. **JWT Tokens**: Implement proper token-based auth
3. **HTTPS**: Always use secure connections
4. **Rate Limiting**: Prevent brute force attacks
5. **Password Policies**: Enforce strong passwords

## 7. Adding New Users

### Via SQL:
```sql
INSERT INTO public.user_credentials (email, password, role) VALUES
('newuser@example.com', 'password123', 'user');
```

### Via Application:
- Use the sign-up feature in the login page
- New users will be automatically added to the table

## 8. User Roles

- **admin**: Full access to all features
- **user**: Standard user access
- **Custom roles**: Can be added as needed

## 9. Troubleshooting

- **"Invalid credentials"**: Check if user exists in `user_credentials` table
- **"User already exists"**: Email is already registered
- **Session issues**: Clear browser localStorage
- **Database errors**: Check table structure and permissions

## 10. Production Recommendations

1. **Password Hashing**:
   ```sql
   -- Use bcrypt or similar for password hashing
   -- Never store plain text passwords
   ```

2. **JWT Implementation**:
   ```javascript
   // Implement JWT tokens for better security
   // Store tokens in httpOnly cookies
   ```

3. **Database Security**:
   ```sql
   -- Enable RLS for user_credentials table
   ALTER TABLE user_credentials ENABLE ROW LEVEL SECURITY;
   
   -- Create appropriate policies
   CREATE POLICY "Users can only see their own credentials" ON user_credentials
     FOR SELECT USING (auth.uid()::text = id::text);
   ```

4. **Environment Variables**:
   ```env
   # Add JWT secret for production
   REACT_APP_JWT_SECRET=your_jwt_secret_here
   ``` 