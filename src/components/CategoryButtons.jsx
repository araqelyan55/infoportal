import Button from './Button.jsx';

export default function CategoryButtons({ categories, base, active, navigate }) {
  return (
    <div className="categoryButtons">
      <Button variant={!active ? 'primary' : 'secondary'} onClick={() => navigate(base)}>
        Все
      </Button>

      {categories.map((category) => (
        <Button
          key={category.slug}
          variant={active === category.slug ? 'primary' : 'secondary'}
          onClick={() => navigate(`${base}/category/${category.slug}`)}
        >
          {category.title}
        </Button>
      ))}
    </div>
  );
}
