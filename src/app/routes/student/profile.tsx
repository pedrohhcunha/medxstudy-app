import { useState } from 'react';

import { ContentLayout } from '@/components/layouts';
import {
  ProfileChangePassword,
  ProfileData,
  ProfileEdit,
} from '@/features/profile';
import { StudentProfileData } from '@/features/student/components/student-profile-data';
import { StudentProfileEdit } from '@/features/student/components/student-profile-edit';

const StudentProfileRoute = () => {
  const [isEditingUser, setIsEditingUser] = useState<boolean>(false);
  const [isEditingStudent, setIsEditingStudent] = useState<boolean>(false);

  return (
    <ContentLayout title='Perfil do Estudante'>
      <div className='flex flex-col pb-2 gap-6'>
        <div className='w-full'>
          {!isEditingUser && <ProfileData setIsEditing={setIsEditingUser} />}
          {isEditingUser && <ProfileEdit setIsEditing={setIsEditingUser} />}
        </div>

        <div className='grid grid-cols-1 xl:grid-cols-2 gap-6'>
          <div className='w-full'>
            {!isEditingStudent && (
              <StudentProfileData setIsEditing={setIsEditingStudent} />
            )}
            {isEditingStudent && (
              <StudentProfileEdit setIsEditing={setIsEditingStudent} />
            )}
          </div>

          <div className='w-full'>
            <ProfileChangePassword />
          </div>
        </div>
      </div>
    </ContentLayout>
  );
};

export default StudentProfileRoute;
