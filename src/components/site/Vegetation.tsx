import * as THREE from 'three'
import { getMaterial } from '../../materials/library'
import { InstancedItems, type Item } from '../primitives/InstancedItems'
import { leafGeometry, limbGeometry, tuftGeometry, type Planting } from './vegetationData'

// White base colour: each instance supplies its own green
const foliage = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: THREE.DoubleSide })

export function Vegetation({ planting, shrubs = [], tufts = [] }: { planting?: Planting; shrubs?: Item[]; tufts?: Item[] }) {
  return (
    <group>
      {planting && <InstancedItems items={planting.limbs} geometry={limbGeometry} material={getMaterial('bark')} />}
      {planting && <InstancedItems items={planting.leaves} geometry={leafGeometry} material={foliage} receiveShadow={false} />}
      {shrubs.length > 0 && <InstancedItems items={shrubs} geometry={leafGeometry} material={foliage} />}
      {tufts.length > 0 && <InstancedItems items={tufts} geometry={tuftGeometry} material={foliage} castShadow={false} />}
    </group>
  )
}
