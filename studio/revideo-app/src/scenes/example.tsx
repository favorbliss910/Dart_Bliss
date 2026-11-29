import {Circle, makeScene2D} from '@revideo/2d';
import {createRef, all} from '@revideo/core';
export default makeScene2D('example', function* (view) {
  const c = createRef<Circle>();
  view.add(<Circle ref={c} size={200} fill="#ffd166" x={-800} />);
  yield* all(c().position.x(800, 1), c().fill('#e63946', 1));
});
