import { View } from '@react-pdf/renderer'
import Html from 'react-pdf-html'
import { listHtml } from '../cv/markdown'
import { cvBulletStylesheet } from '../styles/layout'

const Bullets = ({ items }: { items: string[] }) => (
  <View style={{ marginTop: 2 }}>
    {items.map((item, index) => (
      <View key={index} wrap={false}>
        <Html stylesheet={cvBulletStylesheet}>{listHtml([item])}</Html>
      </View>
    ))}
  </View>
)

export default Bullets
