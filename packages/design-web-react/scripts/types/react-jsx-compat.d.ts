import type * as React from 'react'

// rc-select 1.x publicly returns JSX.Element. React 19 moved that type to
// React.JSX; supply only Element for that transitive declaration contract.
// JSX intrinsic elements and the application's JSX runtime stay framework-owned.
declare global {
  namespace JSX {
    interface Element extends React.ReactElement<any, any> {}
  }
}
export {}
