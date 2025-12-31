// FETCHES ONLY THAT CATEGORY ASSETS

import React from "react";

import {AssetsByCategoryId} from "@src/features/vod/components/assets-by-category-id";
import {useGetCategoriesById} from "@src/features/categories/api/use-get-categories-by-id";

export const Mode1 = ({
  organizationId,
  secret,
  groupItemId,
  size,
  type,
  showViewAll,
}) => {
  const {isLoading, data} = useGetCategoriesById({
    organizationId,
    groupItemId,
    secret,
  });

  if (isLoading) return null;

  const category = data?.data?.[0];

  return (
    <AssetsByCategoryId
      organizationId={organizationId}
      secret={secret}
      groupItemId={groupItemId}
      category={category}
      size={size}
      type={type}
      showViewAll={showViewAll}
    />
  );
};
