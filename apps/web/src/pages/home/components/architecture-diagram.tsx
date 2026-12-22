import { ARCH_EDGES, ARCH_LABEL, ARCH_LAYOUTS, ARCH_NODES } from "@/constant/architecture-data";
import { edgePath, type Box } from "@/lib/diagram";

type LayoutName = keyof typeof ARCH_LAYOUTS;

const Drawing = ({ layout }: { layout: LayoutName }) => {
  const { width, height, nodeWidth: w, nodeHeight: h } = ARCH_LAYOUTS[layout];
  const arrowId = `arch-arrow-${layout}`;
  const boxes = new Map<string, Box>(ARCH_NODES.map((node) => [node.id, { ...node[layout], w, h }]));

  return (
    <svg
      className={`arch-svg arch-svg-${layout}`}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ARCH_LABEL}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path className="arch-arrowhead" d="M0 1 L9 5 L0 9 z" />
        </marker>
      </defs>
      {ARCH_EDGES.map((edge) => (
        <path
          key={`${edge.from}-${edge.to}`}
          className="arch-edge"
          d={edgePath(boxes.get(edge.from)!, boxes.get(edge.to)!, edge[layout])}
          markerEnd={`url(#${arrowId})`}
        />
      ))}
      {ARCH_NODES.map((node) => (
        <g key={node.id} className={node.isHub ? "arch-node arch-hub" : "arch-node"} transform={`translate(${node[layout].x} ${node[layout].y})`}>
          <rect width={w} height={h} rx={14} />
          <text className="arch-name" x={w / 2} y={h / 2 - 3} textAnchor="middle">
            {node.name}
          </text>
          <text className="arch-note" x={w / 2} y={h / 2 + 19} textAnchor="middle">
            {node.note}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** Wide on a desktop, tall on a phone. CSS shows one of the two and the other is hidden from screen readers too. */
export const ArchitectureDiagram = () => (
  <figure className="arch">
    <Drawing layout="wide" />
    <Drawing layout="narrow" />
  </figure>
);
