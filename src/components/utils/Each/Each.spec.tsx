import { Fragment } from 'react';

import { render, screen } from '@testing-library/react';

import { Each } from '.';

describe('<Each />', () => {
  it('renders all items using the render prop', () => {
    const items = ['Apple', 'Banana', 'Cherry'];

    render(
      <Each
        of={items}
        render={(item) => (
          <div key={item} data-testid="item">
            {item}
          </div>
        )}
      />,
    );

    const renderedItems = screen.getAllByTestId('item');
    expect(renderedItems).toHaveLength(items.length);

    items.forEach((item, index) => {
      expect(renderedItems[index]).toHaveTextContent(item);
    });
  });

  it('passes the correct index to the render function', () => {
    const items = ['A', 'B', 'C'];

    render(
      <Each
        of={items}
        render={(item, index) => (
          <div key={index} data-testid="item">
            {item}-{index}
          </div>
        )}
      />,
    );

    const renderedItems = screen.getAllByTestId('item');
    renderedItems.forEach((node, index) => {
      expect(node).toHaveTextContent(`${items[index]}-${index}`);
    });
  });

  it('renders nothing when the array is empty', () => {
    const { container } = render(
      <Each of={[]} render={() => <div>Should not render</div>} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('supports fragments returned from render', () => {
    const items = [1, 2];

    render(
      <Each
        of={items}
        render={(item) => (
          <Fragment key={item}>
            <span data-testid="value">{item}</span>
            <span data-testid="separator">|</span>
          </Fragment>
        )}
      />,
    );

    expect(screen.getAllByTestId('value')).toHaveLength(2);
    expect(screen.getAllByTestId('separator')).toHaveLength(2);
  });
});
