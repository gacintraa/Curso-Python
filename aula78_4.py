# Operadores úteis:
# união | união (union) - Une
# intersecção & (intersection) - Itens presentes em ambos
# diferença - Itens presentes apenas no set da esquerda
# diferença simétrica ^ - Itens que não estão em ambos

s1 = {1, 2, 3}
s2 = {2, 3, 4}

s3 = s1 | s2 # ou s1.union(s2) 
print(s3)

s4 = s1 & s2 # ou s1.intersection(s2)
print(s4)

s5_1 = s1 - s2 # ou s1.difference(s2), prioriza sempre o valor a esquerda
s5_2 = s2 - s1
print(s5_1, s5_2)

s6 = s1 ^ s2 # ou s1.symmetric_difference(s2) , aqui não importa a ordem, eles pegam o que não tem em comum
print(s6)

