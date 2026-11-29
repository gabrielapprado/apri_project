import styles from './IconCardGrid.module.css';
import IconCard, { type IconCardProps } from './IconCard';

const IconCardGridSCONST = ({ items }: { items: IconCardProps[] }) => {
  return (
    <div className={styles.grid}>
      {items.map((item, index) => (
        <IconCard
          key={index}
          icon={item.icon}
          titulo={item.titulo}
          descricao={item.descricao}
        />
      ))}
    </div>
  );
};

export default IconCardGridSCONST;