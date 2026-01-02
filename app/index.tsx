import colors from "@/shared/colors";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { useEffect,useCallback, useState } from "react";
import { Dimensions, Image, Platform, View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from 'expo-auth-session'
import { useSSO } from '@clerk/clerk-expo'
import { doc, setDoc } from "firebase/firestore";
import { firestoredb } from "@/config/Firbaseconfig";


export const useWarmUpBrowser = () => {
  useEffect(() => {
    if (Platform.OS !== 'android') return
    void WebBrowser.warmUpAsync()
    return () => {
      // Cleanup: closes browser when component unmounts
      void WebBrowser.coolDownAsync()
      
    }
  }, [])
}

WebBrowser.maybeCompleteAuthSession()
export default function Index() {
   const { isSignedIn } = useAuth()
   const router = useRouter();
   const {user}= useUser()
  const [loading, setloading] = useState(true)
   

  useEffect(() => {
    if(isSignedIn){
      router.replace('/(tabs)/Home')
    }
    if (isSignedIn!= undefined) {
      setloading(false)
    }

  },[isSignedIn])
   useWarmUpBrowser()

  // Use the `useSSO()` hook to access the `startSSOFlow()` method
  const { startSSOFlow } = useSSO()

  const onLoginPress = useCallback(async () => {
    console.log('hiiiiiiiiiiiii');
    
    try {
      // Start the authentication process by calling `startSSOFlow()`
      const { createdSessionId, setActive, signIn, signUp } = await startSSOFlow({
        strategy: 'oauth_google',
        // For web, defaults to current path
        // For native, you must pass a scheme, like AuthSession.makeRedirectUri({ scheme, path })
        // For more info, see https://docs.expo.dev/versions/latest/sdk/auth-session/#authsessionmakeredirecturioptions
        redirectUrl: AuthSession.makeRedirectUri(),
      })
      if (signUp) {
        await setDoc(doc(firestoredb,'users',signUp?.emailAddress ?? ''),{
          email:signUp?.emailAddress,
          name:(signUp?.firstName ?? '')+' '+(signUp?.lastName ?? ''),
          joindate: new Date(),
          credits:20
        })
      }

      // If sign in was successful, set the active session
      if (createdSessionId) {
        setActive!({
          session: createdSessionId,
          // Check for session tasks and navigate to custom UI to help users resolve them
          // See https://clerk.com/docs/guides/development/custom-flows/overview#session-tasks
          navigate: async ({ session }) => {
              if (session?.currentTask) {
                console.log(session?.currentTask)
                // Cast to any because '/sign-in/tasks' is not present in the generated route union types
                router.push('/sign-in/tasks' as unknown as any)
                return
              }
  
              router.push('/')
            },
        })
      } else {
        // If there is no `createdSessionId`,
        // there are missing requirements, such as MFA
        // See https://clerk.com/docs/guides/development/custom-flows/authentication/oauth-connections#handle-missing-requirements
      }
    } catch (err) {
      // See https://clerk.com/docs/guides/development/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }, [])

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        paddingTop: Platform.OS == "android" ? 10 : 40,
        justifyContent: "center",
      }}
    >
      <Image
        source={require("../assets/images/login.png")}
        className=" bg-transparent"
        style={{
          width: Dimensions.get("screen").width * 0.85,
          height: 280,
          resizeMode: "contain",
        
        }}
      />
      <View>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            textAlign: "center",
            marginTop: 10,
            color: colors.primary,
          }}
        >
          Welcome to AI pocket Agent
        </Text>
        <Text style={{ fontSize: 16, textAlign: "center", color: colors.gray }}>
          Your Ultimate Ai personal Agent to make life easier. Try it Today
          completely free
        </Text>
      </View>
      {!loading&&<TouchableOpacity
        style={{
          width: "100%",
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 12,
          marginTop: 50,
        }} onPress={onLoginPress}
      >
        <Text
          style={{ color: colors.white, textAlign: "center", fontSize: 16 }}
        >
          Get started
        </Text>
      </TouchableOpacity>}
      {loading==undefined&&<ActivityIndicator size={'large'} />}
    </View>
  );
}
