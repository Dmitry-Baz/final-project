import { useModel } from '@playcanvas/react/hooks';
import { Render } from '@playcanvas/react/components';
 
export function ModelViewer() {
  const { asset } = useModel('model.glb');
 
  // If the asset is not loaded, return null    
  if (!asset) return null;
 
  // If the asset is loaded, render it
  return <Render type='asset' asset={asset} />;
}

