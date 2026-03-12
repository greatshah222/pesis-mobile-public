package mobile.tv.pesis

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

// MANUAL PACKAGE STARTS
import android.os.Bundle;
import com.reactnative.googlecast.api.RNGCCastContext

// MANUAL PACKAGE ENDS



class MainActivity : ReactActivity() {

    // MANUAL PACKAGE STARTS
   override fun onCreate(savedInstanceState: Bundle?) {
     // MANUAL PACKAGE STARTS GOOGLE CAST STARTS
    super.onCreate(null) // BISHAL MANUAL CHANGES THIS IS IMPORTANT HERE SO APPS DOES NOT CRASH
    // lazy load Google Cast context (if supported on this device)
    RNGCCastContext.getSharedInstance(this)
     // MANUAL PACKAGE STARTS GOOGLE CAST ENDS


  }

  // MANUAL PACKAGE ENDS
  

  

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "PesisTV"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
}
