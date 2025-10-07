import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import NetworkGraph from '../../components/NetworkGraph';
import BackButton from '../../components/BackButton';
import { TrendingUp, Users, Handshake, MessageSquare, Calendar, Award } from 'lucide-react';

interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  bio?: string;
  subscription_tier: string;
  created_at: string;
}

interface Connection {
  id: string;
  user_id: string;
  connected_user_id: string;
  status: string;
}

interface DashboardStat {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

export default function ProfileSection() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [users, setUsers] = useState<Profile[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [stats, setStats] = useState<DashboardStat[]>([]);

  useEffect(() => {
    fetchProfile();
    fetchUsers();
    fetchConnections();
  }, [user]);

  useEffect(() => {
    if (profile && connections) {
      const acceptedConnections = connections.filter(c => c.status === 'accepted').length;
      const pendingConnections = connections.filter(c => c.status === 'pending').length;

      setStats([
        {
          label: 'Conexões',
          value: acceptedConnections,
          icon: <Users size={20} />,
          color: 'from-blue-500 to-blue-600'
        },
        {
          label: 'Pendentes',
          value: pendingConnections,
          icon: <Handshake size={20} />,
          color: 'from-amber-500 to-amber-600'
        },
        {
          label: 'Mensagens',
          value: 0,
          icon: <MessageSquare size={20} />,
          color: 'from-green-500 to-green-600'
        },
        {
          label: 'Nível',
          value: profile.subscription_tier.toUpperCase(),
          icon: <Award size={20} />,
          color: 'from-purple-500 to-purple-600'
        }
      ]);
    }
  }, [profile, connections]);

  const fetchProfile = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (data) setProfile(data);
  };

  const fetchUsers = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .limit(20);

    if (data) setUsers(data);
  };

  const fetchConnections = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('connections')
      .select('*')
      .or(`user_id.eq.${user.id},connected_user_id.eq.${user.id}`);

    if (data) setConnections(data);
  };

  const handleStartChat = async (userId: string) => {
    console.log('Starting chat with:', userId);
  };

  const handleSendConnectionRequest = async (userId: string) => {
    if (!user) return;

    const { error } = await supabase.from('connections').insert({
      user_id: user.id,
      connected_user_id: userId,
      status: 'pending'
    });

    if (!error) {
      fetchConnections();
    }
  };

  const handleNegotiate = async (userId: string) => {
    console.log('Negotiating with:', userId);
  };

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <BackButton />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <div className="flex items-start gap-6 mb-8">
          <div className="relative">
            <img
              src={profile.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.id}`}
              alt={profile.full_name}
              className="w-24 h-24 rounded-full border-4 border-blue-500"
            />
            <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white" />
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.full_name}</h1>
            <p className="text-gray-600 mb-4">{profile.email}</p>
            {profile.bio && <p className="text-gray-700">{profile.bio}</p>}
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
              <Calendar size={16} />
              <span>Membro desde {new Date(profile.created_at).toLocaleDateString('pt-BR')}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${stat.color} rounded-xl p-4 text-white`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm opacity-90">{stat.label}</span>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Rede de Conexões</h2>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <TrendingUp size={18} className="text-green-500" />
            <span>{users.length} usuários ativos</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl overflow-hidden" style={{ height: '600px' }}>
          <NetworkGraph
            currentUserId={user?.id || ''}
            users={users}
            connections={connections}
            onStartChat={handleStartChat}
            onSendConnectionRequest={handleSendConnectionRequest}
            onNegotiate={handleNegotiate}
          />
        </div>
      </motion.div>
    </div>
  );
}
