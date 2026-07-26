import React from 'react';

export type CellSemanticType = {
  classNames?: {
    label?: string;
    content?: string;
  };
  styles?: {
    label?: React.CSSProperties;
    content?: React.CSSProperties;
  };
};

export interface DescriptionsContextProps {
  classNames?: CellSemanticType['classNames'];
  styles?: CellSemanticType['styles'];
}

const DescriptionsContext = React.createContext<DescriptionsContextProps>(null!);

export default DescriptionsContext;
