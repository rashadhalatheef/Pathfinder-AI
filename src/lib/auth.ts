'use client';

import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  User,
} from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase';

/**
 * Creates a user profile document in Firestore.
 * This is a non-blocking operation.
 * @param user The Firebase user object.
 * @param additionalData Additional data to store in the profile.
 */
function createUserProfileDocument(
  user: User,
  additionalData: { givenName: string }
) {
  const firestore = getFirestore(user.app);
  const userProfileRef = doc(firestore, `userProfiles/${user.uid}`);

  const profileData = {
    id: user.uid,
    externalAuthId: user.uid,
    givenName: additionalData.givenName,
    email: user.email,
    dateJoined: serverTimestamp(),
    lastLogin: serverTimestamp(),
  };

  // Use the non-blocking set function as per project guidelines.
  setDocumentNonBlocking(userProfileRef, profileData, { merge: true });
}

/**
 * Signs up a new user with email and password, updates their profile,
 * and creates a user profile document in Firestore.
 * @param name The user's display name.
 * @param email The user's email.
 * @param password The user's password.
 */
export async function signUpWithEmailAndPassword(
  name: string,
  email: string,
  password: string
) {
  const auth = getAuth();
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
  const user = userCredential.user;

  // We need to await profile update to ensure name is available right away.
  await updateProfile(user, { displayName: name });

  // Create the Firestore document (non-blocking).
  createUserProfileDocument(user, { givenName: name });

  return userCredential;
}

/**
 * Signs in a user with Google and creates a user profile document
 * in Firestore if they are a new user.
 */
export async function signInWithGoogle() {
  const auth = getAuth();
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  const additionalInfo = getAdditionalUserInfo(result);
  if (additionalInfo?.isNewUser) {
    // Create the Firestore document for new Google users.
    createUserProfileDocument(user, { givenName: user.displayName || 'User' });
  } else {
    // For existing users, we can just update the last login time.
    // This is a good practice but omitted here to keep it simple.
  }

  return result;
}
