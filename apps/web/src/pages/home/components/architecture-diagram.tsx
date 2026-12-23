import { DIAGRAM_EDGES, DIAGRAM_NODES, DIAGRAM_SIZE, PATH_NODES, type BuildPath } from "@/constant/architecture-data";

/** Seven parts on one board. The path picked below lights the parts it goes through. */
export const ArchitectureDiagram = ({ path }: { path: BuildPath }) => {
  const lit = PATH_NODES[path];

  return (
    <div className="diagram-scroll" tabIndex={0} role="region" aria-label="System diagram" data-lenis-prevent-horizontal>
      <div className="diagram" style={{ width: DIAGRAM_SIZE.width, height: DIAGRAM_SIZE.height }}>
        <svg width={DIAGRAM_SIZE.width} height={DIAGRAM_SIZE.height} viewBox={`0 0 ${DIAGRAM_SIZE.width} ${DIAGRAM_SIZE.height}`} className="diagram-lines">
          <defs>
            <marker id="diagram-arrow" orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible">
              <path d="M0 0 L4 2 L0 4 Z" fill="context-stroke" stroke="none" />
            </marker>
          </defs>
          {DIAGRAM_EDGES.map((edge) => (
            <path
              key={edge.d}
              d={edge.d}
              className={lit.includes(edge.key) ? "edge edge-on" : "edge"}
              markerEnd={edge.hasArrow ? "url(#diagram-arrow)" : undefined}
              role={edge.label ? "img" : undefined}
              aria-label={edge.label}
            />
          ))}
        </svg>
        {DIAGRAM_NODES.map((node) => (
          <div key={node.key} className={lit.includes(node.key) ? "node node-on" : "node"} style={{ left: node.left, top: node.top, width: node.width }}>
            <span>
              <b>{node.name}</b>
              <br />
              <span className="node-detail">{node.detail}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
