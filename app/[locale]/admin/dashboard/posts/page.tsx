import { postsColumns } from "@/components/columns/posts-columns";
import { DataTable } from "@/components/data-table";
import { deletePost } from "@/app/models/db/lib/actions/posts";
import NavigationButton from "@/components/NavigationButton";
import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { getAllPosts } from "@/app/models/db/lib/services/posts";

export default async function PostTable() {
  const allPosts = (await getAllPosts()) || [];

  return (
    <div className="w-full space-y-6">
      {/* Header with Title and Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Posts & Content Sections
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {allPosts.length} {allPosts.length === 1 ? "post" : "posts"}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage website content blocks, promotional sections, and about/mission posts.
          </p>
        </div>

        <NavigationButton
          routeName="newPost"
          value="+ Add New Post"
          className="self-start sm:self-auto shadow-xs"
        />
      </div>

      {/* Content Area */}
      {allPosts.length === 0 ? (
        <Card className="w-full h-80 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 bg-white rounded-xl shadow-2xs">
          <CardContent className="flex flex-col items-center text-center p-8">
            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-4">
              <FileText className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-gray-900 text-lg font-semibold mb-1">
              No Posts Found
            </h3>
            <p className="text-gray-500 text-sm max-w-sm mb-6">
              You haven&apos;t added any content posts yet. Create your first post to display on the website.
            </p>
            <NavigationButton
              routeName="newPost"
              value="+ Add Your First Post"
            />
          </CardContent>
        </Card>
      ) : (
        <DataTable
          columns={postsColumns}
          data={allPosts}
          routeName="posts"
          deleteAction={deletePost}
        />
      )}
    </div>
  );
}
