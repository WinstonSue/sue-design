import { SueIcon } from '../../_util/icon'
import { Calendar, Clock } from 'lucide-react'
import React from 'react';

import type { PickerMode } from '@rc-component/picker/interface';

import { TIME } from './constant';

interface UseSuffixIconProps {
  picker?: PickerMode;
  hasFeedback?: boolean;
  feedbackIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
}

const useSuffixIcon = ({ picker, hasFeedback, feedbackIcon, suffixIcon }: UseSuffixIconProps) => {
  if (suffixIcon === null || suffixIcon === false) {
    return null;
  }
  if (suffixIcon === true || suffixIcon === undefined) {
    return (
      <>
        {picker === TIME ? (
          <SueIcon icon={Clock} aria-hidden="true" />
        ) : (
          <SueIcon icon={Calendar} aria-hidden="true" />
        )}
        {hasFeedback && feedbackIcon}
      </>
    );
  }

  return suffixIcon;
};

export default useSuffixIcon;
