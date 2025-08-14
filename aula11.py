# Precedencia dos operadores

# Essa e a ordem dos operadores:

# 1. (n + n) Sempre de dentro pra fora
# 2. **
# 3. * / // % Sempre da esquerda pra direita
# 4. + -

conta_1 = 1 + 1 ** 5 + 5 # 7 
conta_2 = (1 + 1) ** (5 + 5) # 1024
conta_3 = (1 + (0.5 + 0.5)) ** (5 + 5) # 1024
print(conta_1, conta_2, conta_3)