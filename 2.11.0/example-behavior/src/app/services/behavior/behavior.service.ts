import { Injectable } from '@angular/core';
import { Capacitor, PluginListenerHandle, registerPlugin } from '@capacitor/core';
import {
  WgtBehaviorConfiguration,
  WgtBehaviorPlugin,
  WgtBehaviorResult,
  WgtFinishStatus,
} from '@fip360/widget-behavior-capacitor';
import { LICENSE_APIKEY_ANDROID, LICENSE_APIKEY_IOS, WGT_BEHAVIOR_EVENTS } from 'src/app/constants';

const WgtBehavior = registerPlugin<WgtBehaviorPlugin>('WgtBehavior');
const INITIALIZE_TIMEOUT_MS = 10000;

export function behaviorErrorMessage(result: Pick<WgtBehaviorResult, 'errorMessage' | 'errorType'>): string {
  return result.errorMessage || result.errorType?.replace(/_/g, ' ') || 'Unknown error';
}

@Injectable({
  providedIn: 'root'
})
export class BehaviorService {
  sessionId: string = '';
  userId: string = '';

  constructor() {}

  initialize = async (): Promise<WgtBehaviorResult> => {
    console.log('Launching initialize...');

    const licenseKey =
      Capacitor.getPlatform() === 'ios' ? LICENSE_APIKEY_IOS : LICENSE_APIKEY_ANDROID;

    const widgetConfig: WgtBehaviorConfiguration = {
      licenseKey,
      enableSupportLogs: true,
    };

    return this.withTimeout(WgtBehavior.initialize(widgetConfig), INITIALIZE_TIMEOUT_MS);
  };

  private withTimeout(promise: Promise<WgtBehaviorResult>, ms: number): Promise<WgtBehaviorResult> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<WgtBehaviorResult>((resolve) => {
      timer = setTimeout(() => {
        resolve({
          finishStatus: WgtFinishStatus.Error,
          finishStatusDescription: 'STATUS_ERROR',
          errorType: 'TIMEOUT',
          errorMessage: `initialize timeout after ${ms / 1000}s`,
        });
      }, ms);
    });

    return Promise.race([promise, timeout]).finally(() => {
      if (timer) {
        clearTimeout(timer);
      }
    });
  }

  clearSessionData = async (): Promise<WgtBehaviorResult> => {
    return WgtBehavior.clearSessionData();
  };

  setAutoLogoutAction = async (): Promise<WgtBehaviorResult> => {
    return WgtBehavior.setAutoLogoutAction();
  };

  setUserId = async (userId: string): Promise<WgtBehaviorResult> => {
    return WgtBehavior.setUserId({ userId });
  };

  setSessionId = async (sessionId: string): Promise<WgtBehaviorResult> => {
    return WgtBehavior.setSessionId({ sessionId });
  };

  setPosition = async (position: string): Promise<WgtBehaviorResult> => {
    return WgtBehavior.setPosition({ position });
  };

  addEventsListener = (callback: (response: any) => void): Promise<PluginListenerHandle> => {
    return WgtBehavior.addListener(WGT_BEHAVIOR_EVENTS, callback);
  };
}
