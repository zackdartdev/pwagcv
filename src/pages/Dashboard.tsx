import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import GlassDock from '../components/GlassDock';
import ProfileSection from './dashboard/ProfileSection';
import CommunitySection from './dashboard/CommunitySection';
import SubscriptionSection from './dashboard/SubscriptionSection';

export default function Dashboard() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('profile');

  useEffect(() => {
    const createOrUpdateProfile = async () => {
      if (!user) return;

      try {
        const { data: existingProfile, error: fetchError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (fetchError) {
          console.error('Error fetching profile:', fetchError);
          return;
        }

        if (!existingProfile) {
          const { error: insertError } = await supabase.from('profiles').insert({
            id: user.id,
            email: user.email || '',
            full_name: user.email?.split('@')[0] || 'User',
            avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`
          });

          if (insertError) {
            console.error('Error creating profile:', insertError);
          }
        }
      } catch (error) {
        console.error('Profile creation error:', error);
      }
    };

    createOrUpdateProfile();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 pb-32">
        {activeSection === 'profile' && <ProfileSection />}
        {activeSection === 'community' && <CommunitySection />}
        {activeSection === 'subscription' && <SubscriptionSection />}
      </div>

      <GlassDock activeSection={activeSection} onSectionChange={setActiveSection} />
    </div>
  );
}
