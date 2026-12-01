# rubocop-migration: `Migration/ChangeColumnNull` crashes when the table name is not a literal

`Migration/ChangeColumnNull` raises `NoMethodError` when the first argument of `change_column_null` is a variable instead of a symbol or string literal.

## Versions

- rubocop-migration 0.9.0
- rubocop 1.92.3
- Ruby 4.0.10

## Reproduce

```sh
bundle install
bundle exec rubocop --only Migration/ChangeColumnNull -d
```

[`db/migrate/20260101000000_set_not_null_on_author_id.rb`](db/migrate/20260101000000_set_not_null_on_author_id.rb):

```ruby
class SetNotNullOnAuthorId < ActiveRecord::Migration[8.0]
  def change
    %i[posts comments].each do |table|
      change_column_null table, :author_id, false
    end
  end
end
```

## Actual

```
An error occurred while Migration/ChangeColumnNull cop was inspecting db/migrate/20260101000000_set_not_null_on_author_id.rb:4:6.

lib/rubocop/cop/migration/change_column_null.rb:183:in 'RuboCop::Cop::Migration::ChangeColumnNull#find_table_name_from_change_column_null': undefined method 'value' for an instance of RuboCop::AST::VarNode (NoMethodError)
lib/rubocop/cop/migration/change_column_null.rb:124:in 'RuboCop::Cop::Migration::ChangeColumnNull#autocorrect_change_column_null'
lib/rubocop/cop/migration/change_column_null.rb:107:in 'RuboCop::Cop::Migration::ChangeColumnNull#autocorrect'

2 files inspected, no offenses detected
```

The offense itself is not reported either.

## Expected

The offense is reported. When the table name (or column name) cannot be read statically, the cop skips the autocorrection instead of raising.

## Cause

`find_table_name_from_change_column_null` calls `node.first_argument.value`, which only exists on literal nodes (`sym` / `str`). `find_column_name_from_change_column_null` (`node.arguments[1].value`) has the same assumption.

With `change_column_null table, :author_id, true`, the cop reports the offense without crashing, because that path does not build the autocorrection.

## Side effect

RuboCop does not save results to its cache for the rest of the process once any cop raises (`RuboCop::Runner#save_in_cache`), so with `--parallel` a large part of the result cache is lost on every run.
