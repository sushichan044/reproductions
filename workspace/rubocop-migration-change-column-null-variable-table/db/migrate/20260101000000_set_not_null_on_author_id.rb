class SetNotNullOnAuthorId < ActiveRecord::Migration[8.0]
  def change
    %i[posts comments].each do |table|
      change_column_null table, :author_id, false
    end
  end
end
