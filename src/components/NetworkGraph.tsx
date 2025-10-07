import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Handshake, UserPlus, X } from 'lucide-react';

interface User {
  id: string;
  full_name: string;
  avatar_url?: string;
  email: string;
}

interface Connection {
  id: string;
  user_id: string;
  connected_user_id: string;
  status: string;
}

interface NetworkNode {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  user: User;
}

interface ContextMenuState {
  show: boolean;
  x: number;
  y: number;
  user: User | null;
}

interface NetworkGraphProps {
  currentUserId: string;
  users: User[];
  connections: Connection[];
  onStartChat: (userId: string) => void;
  onSendConnectionRequest: (userId: string) => void;
  onNegotiate: (userId: string) => void;
}

export default function NetworkGraph({
  currentUserId,
  users,
  connections,
  onStartChat,
  onSendConnectionRequest,
  onNegotiate
}: NetworkGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<NetworkNode[]>([]);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    show: false,
    x: 0,
    y: 0,
    user: null
  });
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const currentUser = users.find(u => u.id === currentUserId);

    const newNodes: NetworkNode[] = users.map((user, index) => {
      if (user.id === currentUserId) {
        return {
          id: user.id,
          x: centerX,
          y: centerY,
          vx: 0,
          vy: 0,
          user
        };
      }

      const angle = (index / (users.length - 1)) * Math.PI * 2;
      const radius = 150 + Math.random() * 100;

      return {
        id: user.id,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        user
      };
    });

    setNodes(newNodes);
  }, [users, currentUserId]);

  useEffect(() => {
    if (!canvasRef.current || nodes.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      setNodes(prevNodes => {
        const updatedNodes = prevNodes.map(node => {
          if (node.id === currentUserId) return node;

          let fx = 0;
          let fy = 0;

          prevNodes.forEach(other => {
            if (other.id === node.id) return;

            const dx = other.x - node.x;
            const dy = other.y - node.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 100 && dist > 0) {
              const force = (100 - dist) / 100;
              fx -= (dx / dist) * force * 0.5;
              fy -= (dy / dist) * force * 0.5;
            }
          });

          const centerNode = prevNodes.find(n => n.id === currentUserId);
          if (centerNode) {
            const dx = centerNode.x - node.x;
            const dy = centerNode.y - node.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const targetDist = 180;

            if (dist > 0) {
              const force = (dist - targetDist) / dist;
              fx += dx * force * 0.02;
              fy += dy * force * 0.02;
            }
          }

          const newVx = (node.vx + fx) * 0.95;
          const newVy = (node.vy + fy) * 0.95;
          const newX = Math.max(50, Math.min(canvas.width - 50, node.x + newVx));
          const newY = Math.max(50, Math.min(canvas.height - 50, node.y + newVy));

          return {
            ...node,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy
          };
        });

        connections.forEach(conn => {
          const node1 = updatedNodes.find(n => n.id === conn.user_id);
          const node2 = updatedNodes.find(n => n.id === conn.connected_user_id);

          if (node1 && node2 && conn.status === 'accepted') {
            ctx.beginPath();
            ctx.moveTo(node1.x, node1.y);
            ctx.lineTo(node2.x, node2.y);
            ctx.strokeStyle = 'rgba(59, 130, 246, 0.2)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });

        updatedNodes.forEach(node => {
          const isCenter = node.id === currentUserId;
          const radius = isCenter ? 40 : 25;

          ctx.beginPath();
          ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = isCenter ? '#3b82f6' : '#e5e7eb';
          ctx.fill();
          ctx.strokeStyle = isCenter ? '#2563eb' : '#d1d5db';
          ctx.lineWidth = isCenter ? 3 : 2;
          ctx.stroke();

          if (node.user.avatar_url) {
            const img = new Image();
            img.src = node.user.avatar_url;
            ctx.save();
            ctx.beginPath();
            ctx.arc(node.x, node.y, radius - 2, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
            ctx.drawImage(img, node.x - radius + 2, node.y - radius + 2, (radius - 2) * 2, (radius - 2) * 2);
            ctx.restore();
          } else {
            ctx.fillStyle = isCenter ? '#ffffff' : '#6b7280';
            ctx.font = `${isCenter ? '16px' : '12px'} Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.user.full_name[0].toUpperCase(), node.x, node.y);
          }
        });

        return updatedNodes;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [nodes.length, connections, currentUserId]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedNode = nodes.find(node => {
      const radius = node.id === currentUserId ? 40 : 25;
      const dist = Math.sqrt((node.x - x) ** 2 + (node.y - y) ** 2);
      return dist <= radius;
    });

    if (clickedNode && clickedNode.id !== currentUserId) {
      setContextMenu({
        show: true,
        x: e.clientX,
        y: e.clientY,
        user: clickedNode.user
      });
    } else {
      setContextMenu({ show: false, x: 0, y: 0, user: null });
    }
  };

  const handleMenuAction = (action: 'chat' | 'connect' | 'negotiate') => {
    if (!contextMenu.user) return;

    switch (action) {
      case 'chat':
        onStartChat(contextMenu.user.id);
        break;
      case 'connect':
        onSendConnectionRequest(contextMenu.user.id);
        break;
      case 'negotiate':
        onNegotiate(contextMenu.user.id);
        break;
    }

    setContextMenu({ show: false, x: 0, y: 0, user: null });
  };

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="w-full h-full cursor-pointer"
        onClick={handleCanvasClick}
      />

      <AnimatePresence>
        {contextMenu.show && contextMenu.user && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{
              position: 'fixed',
              left: contextMenu.x,
              top: contextMenu.y,
              zIndex: 1000
            }}
            className="bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden min-w-[200px]"
          >
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-900">{contextMenu.user.full_name}</p>
                <p className="text-xs text-gray-500">{contextMenu.user.email}</p>
              </div>
              <button
                onClick={() => setContextMenu({ show: false, x: 0, y: 0, user: null })}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            </div>

            <div className="py-2">
              <button
                onClick={() => handleMenuAction('chat')}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700"
              >
                <MessageCircle size={18} />
                <span>Iniciar Chat</span>
              </button>
              <button
                onClick={() => handleMenuAction('negotiate')}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700"
              >
                <Handshake size={18} />
                <span>Negociar</span>
              </button>
              <button
                onClick={() => handleMenuAction('connect')}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700"
              >
                <UserPlus size={18} />
                <span>Conectar</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
