import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Catalogo responsive',
    description: (
      <>Productos separados por genero y categoria, con filtros, favoritos y carrito.</>
    ),
  },
  {
    title: 'API y almacenamiento',
    description: (
      <>Express consulta Firebase y genera recursos optimizados desde Cloudinary.</>
    ),
  },
  {
    title: 'Flujo de compra local',
    description: (
      <>Carrito, usuarios simulados, pedidos, dashboard e facturas generadas en el navegador.</>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
