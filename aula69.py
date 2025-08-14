# Testando com o debugger
# O proprio arquivo, no caso aula69, tambem e um escopo

x = 1

def escopo():
    # global x # faz com que a variavel do escopo externo possa ser modificada no escopo interno
    # x = 10

    def outra_funcao():
        # global x
        # x = 11
        y = 2
        print(x, y)
    
    outra_funcao()
    print(x)

print(x)
escopo()
print(x)
