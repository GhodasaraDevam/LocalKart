import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import prisma from '../prisma/client.js';

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: 'http://localhost:5000/auth/google/callback', // full URL
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;

        // 1️⃣ Check if user exists
        let user = await prisma.user.findUnique({
          where: { email },
        });

        // 2️⃣ If not, create a new user
        if (!user) {
          user = await prisma.user.create({
            data: {
              name: profile.displayName || 'Google User',
              email: email,
              password: null, // no password for Google auth
              role: 'BUYER',  // default role or get from frontend later
              googleId: profile.id, // store Google ID if you add it in Prisma schema
            },
          });
        }

        // 3️⃣ Return DB user
        return done(null, user);
      } catch (error) {
        console.error('Google Strategy Error:', error);
        return done(error, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id); // DB user ID
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;
