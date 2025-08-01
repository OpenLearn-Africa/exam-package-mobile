import React, { ReactNode } from 'react';
import { useTimer } from 'react-timer-hook';
import { View } from 'react-native';
import Text from '../Text';

interface OtpCountdownProps {
  children?: ReactNode;
  timeout: number;
  handleCompleted: () => void;
  textPosition?: 'left' | 'center';
}

export function OtpCountdown({
  children,
  timeout,
  handleCompleted,
  textPosition,
}: OtpCountdownProps) {
  const time = new Date();
  time.setSeconds(time.getSeconds() + timeout);
  const { seconds, minutes, isRunning } = useTimer({
    expiryTimestamp: time,
    autoStart: true,
    onExpire: handleCompleted,
  });

  if (!isRunning && children) {
    return <>{children}</>;
  }

  const formattedTime = `${
    minutes.toString().length < 2 ? `0${minutes}` : minutes
  }:${seconds.toString().length < 2 ? `0${seconds}` : seconds}`;

  return (
    <View>
      <Text fontSize={12} textAlign={textPosition ?? 'left'}>
        Resend OTP in {formattedTime} secs
      </Text>
    </View>
  );
}
