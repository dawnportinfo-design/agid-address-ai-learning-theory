# 4. Safe Feature Policy

The AI layer should prefer features that are useful without exposing private
address content.

Preferred features:

- country model id;
- administrative hierarchy ids;
- postal-zone or postal-equivalent status;
- AMT resolution state;
- quality and confidence class;
- source family;
- language and script;
- grid cell at declared precision;
- alias class;
- correction type;
- validation warning category.

Avoid publishing:

- private address content;
- personal delivery records;
- sensitive location material;
- proof witnesses;
- signing or proof-only secret material;
- model prompts containing sensitive examples.
