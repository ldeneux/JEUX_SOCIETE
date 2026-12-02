-- Migration 006 : « ELDORIA : LES ROYAUMES BRISÉS » devient « ELDORIA : L’ÉVEIL DES BIOMES » (nouveau titre et nouvelle image de fond).
update jeux.plateforme_catalogue
   set nom = 'ELDORIA : L’ÉVEIL DES BIOMES'
 where code = 'eldoria';
