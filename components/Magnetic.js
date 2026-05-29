function Magnetic({ children, className = '', strength = 0.2 }) {
  try {
    const ref = React.useRef(null);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
      if (!ref.current) return;
      const { clientX, clientY } = e;
      const { height, width, left, top } = ref.current.getBoundingClientRect();
      const middleX = clientX - (left + width / 2);
      const middleY = clientY - (top + height / 2);
      setPosition({ x: middleX * strength, y: middleY * strength });
    };

    const reset = () => {
      setPosition({ x: 0, y: 0 });
    };

    return React.cloneElement(children, {
      ref,
      onMouseMove: (e) => {
        handleMouse(e);
        if (children.props.onMouseMove) children.props.onMouseMove(e);
      },
      onMouseLeave: (e) => {
        reset(e);
        if (children.props.onMouseLeave) children.props.onMouseLeave(e);
      },
      className: `${children.props.className || ''} ${className}`,
      style: {
        ...children.props.style,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: position.x === 0 && position.y === 0 
          ? 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)' 
          : 'transform 0.1s linear',
        willChange: 'transform'
      }
    });
  } catch (error) {
    console.error('Magnetic error:', error);
    return children;
  }
}