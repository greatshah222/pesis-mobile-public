import React, { useLayoutEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ClubContent } from '@src/features/organization/components/club-content';

export const ClubScreen = () => {
  const { params } = useRoute();

  const navigation = useNavigation();

  const clubName = params?.club?.name;
  const organizationId = params?.club?.organizationId;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: clubName,
    });
  }, [clubName, navigation]);

  return <ClubContent organizationId={organizationId} showHeader={false} />;
};
