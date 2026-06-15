# Animation - Day 6
- Today I learn about how to install and use GSAP in REACT application.
  
## Installation 
```
npm install gsap @gsap/react
```

## Working Principles
- useGSAP() + Selection
- We need to stop re-rendering when an element updates. So to stop that we make use of `useRef()` for selecting the element.
- useGSAP is somewhat like useEffect but for GSAP which needs to be registered as plugin.
```
useGSAP(() => {
    gsap.method(ref, {property})
}, {dependency})

Dependency
a) scope: containerRef - Because gsap will search for this ref and we are providing it criteria to search
b) dependencies: [] - Its like the dependency array in useEffect
c) reverOnUpdate: true/false - On update do we want to remove the last animation because animation gets stacked on update.
```
- We can make use of `contextSafe` so that we can use it on clicks/interactions.
  
## How to organise
- We can create a component and pass the element that we want to animate in that component as children/props.

## To select multiple elements
- One way to do is create multiple references and other is creating an array in the reference and pushing on creating.
```
Example:
const boxref = useRef([])

return <>
  <div ref={(el) => boxref.current.push(el)}></div>
  <div ref={(el) => boxref.current.push(el)}></div>
  <div ref={(el) => boxref.current.push(el)}></div>
</>
```