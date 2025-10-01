export default abstract class BaseReadModelMapper<R, M> {
  abstract toReadModel(model: M): R;
}
