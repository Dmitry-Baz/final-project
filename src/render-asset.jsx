import { Render } from '@playcanvas/react/components'
import { useModel } from '@playcanvas/react/hooks'
 
const RenderModel = () => {
    const { asset } = useModel('model.glb')
 
    if (!asset) return null
 
    return <Entity>
        <Render type="asset" asset={asset} />
    </Entity>
}