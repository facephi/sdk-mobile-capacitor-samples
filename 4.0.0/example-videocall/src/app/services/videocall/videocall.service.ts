import { Injectable } from '@angular/core';
import { registerPlugin } from '@capacitor/core';
import { SdkVideoCallPlugin, VideoCallConfiguration, VideoCallResult } from '@facephi/sdk-videocall-capacitor';
import { SCREEN_SHARING } from 'src/app/constants';

const SdkVideoCall = registerPlugin<SdkVideoCallPlugin>("SdkVideoCall");

@Injectable({
  providedIn: 'root'
})
export class VideocallService 
{
  constructor() { }

    /**
   * Method that launches the plugin using the authentication with liveness passive mode.
   * @param operationId  Comment for parameter operationId.
   * @returns Promise with a JSON string.
   */
  launchVideoCall = async (): Promise<VideoCallResult> => {
    console.log('Launching videoCall widget...');

    return SdkVideoCall.startVideoCall(this.getVideoCallConfiguration());
  }

  getVideoCallConfiguration() 
  {
    let config: VideoCallConfiguration = { screenSharing: SCREEN_SHARING, extensionName: 'com.facephi.sdk.demo.videoRecording' };
    return config;
  }

  stopScreenSharing = async (): Promise<VideoCallResult> => {
    console.log('Launching stopScreenSharing widget...');

    return SdkVideoCall.stopScreenSharing();
  }

  setVideoCallFlow = async (): Promise<VideoCallResult> => {
    console.log('Launching setVideoCallFlow...');

    return SdkVideoCall.setVideoCallFlow();
  }
}